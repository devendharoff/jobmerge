import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { getUserGovernance, setUserPlan } from './adminStore.js';

/**
 * Official authorized subscription plan pricing table in paise (1 INR = 100 paise).
 * Never trust client-supplied prices; always validate against this server catalog.
 */
export const AUTHORIZED_PLAN_PRICES: Record<string, number> = {
  Pro: 49900,        // ₹499
  VIP: 149900,       // ₹1,499
  Starter: 19900,    // ₹199
  Enterprise: 299900 // ₹2,999
};

export type CanonicalPlanTier = 'Free' | 'Pro' | 'VIP';

export function toCanonicalPlanTier(planTier: string): CanonicalPlanTier | null {
  const normalized = planTier.trim();
  if (normalized === 'Free') return 'Free';
  if (normalized === 'Pro' || normalized === 'Starter') return 'Pro';
  if (normalized === 'VIP' || normalized === 'Accelerator' || normalized === 'Enterprise') return 'VIP';
  return null;
}

export interface BillingOrderRecord {
  orderId: string;
  userId: string;
  userEmail: string;
  planTier: string;
  canonicalPlan: CanonicalPlanTier;
  amountPaise: number;
  currency: string;
  status: 'created' | 'paid' | 'failed' | 'refunded';
  paymentId?: string;
  createdAt: string;
  updatedAt: string;
}

interface BillingEventState {
  processedEventIds: Record<string, { event: string; processedAt: string; outcome: string }>;
  processedPaymentIds: Record<string, { userId: string; userEmail: string; orderId: string; planTier: string; processedAt: string }>;
  userLastEventTimestamp: Record<string, number>;
  orders: Record<string, BillingOrderRecord>;
}

const DATA_DIR = path.join(process.cwd(), 'data');
const BILLING_STATE_PATH = path.join(DATA_DIR, 'billing_events.json');

let billingStateCache: BillingEventState | null = null;

function loadBillingState(): BillingEventState {
  if (billingStateCache) return billingStateCache;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (fs.existsSync(BILLING_STATE_PATH)) {
      const raw = fs.readFileSync(BILLING_STATE_PATH, 'utf-8');
      const parsed = JSON.parse(raw);
      billingStateCache = {
        processedEventIds: parsed.processedEventIds || {},
        processedPaymentIds: parsed.processedPaymentIds || {},
        userLastEventTimestamp: parsed.userLastEventTimestamp || {},
        orders: parsed.orders || {},
      };
      return billingStateCache;
    }
  } catch (err) {
    console.warn('[BillingService] Failed to load billing state, initializing fresh state:', (err as Error)?.message);
  }
  billingStateCache = {
    processedEventIds: {},
    processedPaymentIds: {},
    userLastEventTimestamp: {},
    orders: {},
  };
  return billingStateCache;
}

function saveBillingState(): void {
  if (!billingStateCache) return;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const tmpPath = `${BILLING_STATE_PATH}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(billingStateCache, null, 2), 'utf-8');
    fs.renameSync(tmpPath, BILLING_STATE_PATH);
  } catch (err) {
    console.error('[BillingService] Failed to persist billing state:', (err as Error)?.message);
  }
}

export function resetBillingStateForTests(): void {
  billingStateCache = {
    processedEventIds: {},
    processedPaymentIds: {},
    userLastEventTimestamp: {},
    orders: {},
  };
  saveBillingState();
}

export function recordCreatedOrder(record: Omit<BillingOrderRecord, 'status' | 'createdAt' | 'updatedAt'>): BillingOrderRecord {
  const state = loadBillingState();
  const now = new Date().toISOString();
  const entry: BillingOrderRecord = {
    ...record,
    status: 'created',
    createdAt: now,
    updatedAt: now,
  };
  state.orders[record.orderId] = entry;
  saveBillingState();
  return entry;
}

export function getRecordedOrder(orderId: string): BillingOrderRecord | undefined {
  const state = loadBillingState();
  return state.orders[orderId];
}

export function isPaymentAlreadyProcessed(paymentId: string): BillingEventState['processedPaymentIds'][string] | undefined {
  const state = loadBillingState();
  return state.processedPaymentIds[paymentId];
}

export function markPaymentProcessed(
  paymentId: string,
  info: { userId: string; userEmail: string; orderId: string; planTier: string }
): void {
  const state = loadBillingState();
  state.processedPaymentIds[paymentId] = {
    ...info,
    processedAt: new Date().toISOString(),
  };
  if (state.orders[info.orderId]) {
    state.orders[info.orderId].status = 'paid';
    state.orders[info.orderId].paymentId = paymentId;
    state.orders[info.orderId].updatedAt = new Date().toISOString();
  }
  saveBillingState();
}

function getAdminSupabase(): SupabaseClient | null {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return null;
  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export async function syncPlanToPersistence(
  userEmail: string,
  canonicalPlan: CanonicalPlanTier,
  actor: string,
  reason: string
): Promise<void> {
  const normalizedEmail = userEmail.toLowerCase().trim();
  if (!normalizedEmail) return;

  setUserPlan(normalizedEmail, canonicalPlan, actor, reason);

  const supabase = getAdminSupabase();
  if (supabase) {
    try {
      await supabase
        .from('profiles')
        .update({
          plan: canonicalPlan,
          updated_by: actor,
          updated_at: new Date().toISOString(),
        })
        .eq('email', normalizedEmail);
    } catch (err) {
      console.warn('[BillingService] Supabase profile plan sync warning:', (err as Error)?.message);
    }
  }
}

/**
 * Verifies Razorpay webhook HMAC-SHA256 signature against the exact raw request body.
 * Fails closed if secret or signature is missing or invalid.
 */
export function verifyRazorpayWebhookSignature(
  rawBody: Buffer | string,
  signatureHeader: string | undefined | null,
  webhookSecret: string | undefined | null
): { valid: boolean; reason?: string } {
  if (!webhookSecret || !webhookSecret.trim()) {
    return { valid: false, reason: 'WEBHOOK_SECRET_MISSING' };
  }
  if (!signatureHeader || typeof signatureHeader !== 'string' || !signatureHeader.trim()) {
    return { valid: false, reason: 'SIGNATURE_MISSING' };
  }
  if (!rawBody || (typeof rawBody === 'string' && rawBody.length === 0) || (Buffer.isBuffer(rawBody) && rawBody.length === 0)) {
    return { valid: false, reason: 'EMPTY_BODY' };
  }

  const expectedHex = crypto
    .createHmac('sha256', webhookSecret.trim())
    .update(rawBody)
    .digest('hex');

  const expectedBuf = Buffer.from(expectedHex, 'utf8');
  const receivedBuf = Buffer.from(signatureHeader.trim(), 'utf8');

  if (expectedBuf.length !== receivedBuf.length) {
    return { valid: false, reason: 'SIGNATURE_MISMATCH' };
  }
  if (!crypto.timingSafeEqual(expectedBuf, receivedBuf)) {
    return { valid: false, reason: 'SIGNATURE_MISMATCH' };
  }
  return { valid: true };
}

const SUPPORTED_WEBHOOK_EVENTS = new Set([
  'order.paid',
  'payment.captured',
  'payment.failed',
  'refund.created',
  'refund.processed',
  'payment.dispute.created',
  'subscription.activated',
  'subscription.charged',
  'subscription.cancelled',
  'subscription.halted',
  'subscription.paused',
  'subscription.completed',
  'subscription.expired',
]);

export interface WebhookProcessResult {
  status: number;
  body: {
    received: boolean;
    outcome: 'processed' | 'duplicate' | 'ignored_unsupported' | 'ignored_stale' | 'rejected';
    eventId?: string;
    event?: string;
    error?: string;
  };
}

/**
 * Processes a raw Razorpay webhook request:
 * 1. Fails closed if RAZORPAY_WEBHOOK_SECRET is missing.
 * 2. Verifies X-Razorpay-Signature against rawBody using timingSafeEqual.
 * 3. Parses JSON only after signature verification passes.
 * 4. Enforces durable event-ID idempotency and out-of-order timestamp protection.
 * 5. Restricts processing to explicitly supported events and validated entity/ownership state.
 */
export async function processRazorpayWebhook(params: {
  rawBody: Buffer | string;
  signatureHeader: string | undefined | null;
  eventIdHeader?: string | undefined | null;
  webhookSecret?: string | undefined | null;
}): Promise<WebhookProcessResult> {
  const secret = params.webhookSecret ?? process.env.RAZORPAY_WEBHOOK_SECRET;

  if (!secret || !secret.trim()) {
    console.error('[BillingWebhook] Rejected: RAZORPAY_WEBHOOK_SECRET is not configured.');
    return {
      status: 503,
      body: { received: false, outcome: 'rejected', error: 'Webhook verification not configured.' },
    };
  }

  const sigCheck = verifyRazorpayWebhookSignature(params.rawBody, params.signatureHeader, secret);
  if (!sigCheck.valid) {
    console.warn(`[BillingWebhook] Signature verification failed: reason=${sigCheck.reason}`);
    return {
      status: 400,
      body: { received: false, outcome: 'rejected', error: 'Invalid or missing webhook signature.' },
    };
  }

  let payload: any;
  try {
    const rawStr = Buffer.isBuffer(params.rawBody) ? params.rawBody.toString('utf8') : params.rawBody;
    payload = JSON.parse(rawStr);
  } catch {
    console.warn('[BillingWebhook] Invalid JSON payload after signature check.');
    return {
      status: 400,
      body: { received: false, outcome: 'rejected', error: 'Malformed JSON webhook body.' },
    };
  }

  const eventName = typeof payload?.event === 'string' ? payload.event.trim() : '';
  if (!eventName) {
    return {
      status: 400,
      body: { received: false, outcome: 'rejected', error: 'Missing webhook event name.' },
    };
  }

  const paymentEntity = payload?.payload?.payment?.entity;
  const orderEntity = payload?.payload?.order?.entity;
  const refundEntity = payload?.payload?.refund?.entity;
  const subscriptionEntity = payload?.payload?.subscription?.entity;
  const primaryEntity = subscriptionEntity || orderEntity || paymentEntity || refundEntity;

  const eventCreatedAt = typeof payload?.created_at === 'number'
    ? payload.created_at
    : (typeof primaryEntity?.created_at === 'number' ? primaryEntity.created_at : Math.floor(Date.now() / 1000));

  const eventId = (typeof params.eventIdHeader === 'string' && params.eventIdHeader.trim())
    ? params.eventIdHeader.trim()
    : (typeof payload?.id === 'string' && payload.id.trim())
      ? payload.id.trim()
      : crypto
          .createHash('sha256')
          .update(`${eventName}:${primaryEntity?.id || 'unknown'}:${eventCreatedAt}`)
          .digest('hex');

  const state = loadBillingState();

  if (state.processedEventIds[eventId]) {
    console.log(`[BillingWebhook] eventId=${eventId} event=${eventName} outcome=duplicate`);
    return {
      status: 200,
      body: { received: true, outcome: 'duplicate', eventId, event: eventName },
    };
  }

  if (!SUPPORTED_WEBHOOK_EVENTS.has(eventName)) {
    state.processedEventIds[eventId] = {
      event: eventName,
      processedAt: new Date().toISOString(),
      outcome: 'ignored_unsupported',
    };
    saveBillingState();
    console.log(`[BillingWebhook] eventId=${eventId} event=${eventName} outcome=ignored_unsupported`);
    return {
      status: 200,
      body: { received: true, outcome: 'ignored_unsupported', eventId, event: eventName },
    };
  }

  // Extract notes and correlation identifiers from verified Razorpay entities (never from client headers/params)
  const notes = (orderEntity?.notes || paymentEntity?.notes || subscriptionEntity?.notes || {}) as Record<string, any>;
  const orderId = (orderEntity?.id || paymentEntity?.order_id || refundEntity?.payment_id || '') as string;
  const recordedOrder = orderId ? state.orders[orderId] : undefined;

  const userEmail = (
    (typeof notes.userEmail === 'string' ? notes.userEmail : '') ||
    recordedOrder?.userEmail ||
    ''
  ).toLowerCase().trim();

  const userId = (
    (typeof notes.userId === 'string' ? notes.userId : '') ||
    recordedOrder?.userId ||
    ''
  ).trim();

  const templateSlug = (typeof notes.templateSlug === 'string' ? notes.templateSlug.trim() : '');
  const rawPlanTier = (typeof notes.planTier === 'string' ? notes.planTier.trim() : '') || recordedOrder?.planTier || '';
  const canonicalPlan = rawPlanTier ? toCanonicalPlanTier(rawPlanTier) : null;

  const correlationKey = userEmail || userId || orderId || 'unknown';
  const lastTs = state.userLastEventTimestamp[correlationKey] || 0;

  if (eventCreatedAt < lastTs) {
    state.processedEventIds[eventId] = {
      event: eventName,
      processedAt: new Date().toISOString(),
      outcome: 'ignored_stale',
    };
    saveBillingState();
    console.log(`[BillingWebhook] eventId=${eventId} event=${eventName} correlation=${correlationKey} outcome=ignored_stale`);
    return {
      status: 200,
      body: { received: true, outcome: 'ignored_stale', eventId, event: eventName },
    };
  }

  // Handle portfolio one-time purchase events
  if (templateSlug && userId) {
    const supabase = getAdminSupabase();
    if (eventName === 'order.paid' || eventName === 'payment.captured') {
      const entityStatus = orderEntity?.status || paymentEntity?.status;
      const validStatus = (eventName === 'order.paid' && entityStatus === 'paid') ||
        (eventName === 'payment.captured' && entityStatus === 'captured');
      const paidPaise = Number(orderEntity?.amount_paid ?? orderEntity?.amount ?? paymentEntity?.amount ?? 0);

      if (validStatus && paidPaise > 0 && supabase) {
        const { data: tpl } = await supabase
          .from('portfolio_templates')
          .select('price_inr')
          .eq('slug', templateSlug)
          .maybeSingle();
        const expectedPaise = Math.round((typeof tpl?.price_inr === 'number' ? tpl.price_inr : 199) * 100);

        if (paidPaise >= expectedPaise) {
          await supabase.from('portfolio_purchases').upsert(
            {
              user_id: userId,
              template_slug: templateSlug,
              razorpay_order_id: orderEntity?.id || paymentEntity?.order_id || '',
              razorpay_payment_id: paymentEntity?.id || '',
              amount_inr: Math.round(paidPaise / 100),
              status: 'paid',
            },
            { onConflict: 'user_id,template_slug' }
          );
        }
      }
    } else if (eventName === 'refund.created' || eventName === 'refund.processed' || eventName === 'payment.dispute.created') {
      if (supabase && (paymentEntity?.id || refundEntity?.payment_id)) {
        const pid = paymentEntity?.id || refundEntity?.payment_id;
        await supabase
          .from('portfolio_purchases')
          .update({ status: 'refunded' })
          .eq('razorpay_payment_id', pid);
      }
    }
  }

  // Handle subscription / plan entitlement events
  if (userEmail) {
    if (eventName === 'order.paid' || eventName === 'payment.captured') {
      const isOrderPaid = eventName === 'order.paid' && orderEntity?.status === 'paid';
      const isPaymentCaptured = eventName === 'payment.captured' && paymentEntity?.status === 'captured';
      const paidPaise = Number(orderEntity?.amount_paid ?? orderEntity?.amount ?? paymentEntity?.amount ?? 0);
      const currency = String(orderEntity?.currency || paymentEntity?.currency || 'INR').toUpperCase();
      const expectedPaise = rawPlanTier ? AUTHORIZED_PLAN_PRICES[rawPlanTier] : undefined;

      if ((isOrderPaid || isPaymentCaptured) && canonicalPlan && canonicalPlan !== 'Free' && expectedPaise && paidPaise >= expectedPaise && currency === 'INR') {
        const paymentId = paymentEntity?.id || '';
        const existingPayment = paymentId ? state.processedPaymentIds[paymentId] : undefined;

        // Prevent one customer's payment from upgrading another user
        if (existingPayment && existingPayment.userEmail !== userEmail) {
          console.warn(`[BillingWebhook] Cross-user payment replay blocked: eventId=${eventId} paymentId=${paymentId}`);
        } else {
          await syncPlanToPersistence(
            userEmail,
            canonicalPlan,
            'razorpay_webhook',
            `Verified ${eventName} (${eventId}) for ${rawPlanTier}`
          );
          if (paymentId) {
            markPaymentProcessed(paymentId, { userId, userEmail, orderId, planTier: rawPlanTier });
          }
        }
      }
    } else if (eventName === 'subscription.activated' || eventName === 'subscription.charged') {
      const subStatus = subscriptionEntity?.status;
      if (subStatus === 'active' && canonicalPlan && canonicalPlan !== 'Free') {
        await syncPlanToPersistence(
          userEmail,
          canonicalPlan,
          'razorpay_webhook',
          `Verified ${eventName} (${eventId}) status=${subStatus}`
        );
      }
    } else if (
      eventName === 'payment.failed' ||
      eventName === 'refund.created' ||
      eventName === 'refund.processed' ||
      eventName === 'payment.dispute.created' ||
      eventName === 'subscription.cancelled' ||
      eventName === 'subscription.halted' ||
      eventName === 'subscription.paused' ||
      eventName === 'subscription.completed' ||
      eventName === 'subscription.expired'
    ) {
      // Only downgrade if the user currently has a paid plan or matching order
      const currentGov = getUserGovernance(userEmail);
      if (currentGov.plan !== 'Free') {
        await syncPlanToPersistence(
          userEmail,
          'Free',
          'razorpay_webhook',
          `Entitlement revoked via ${eventName} (${eventId})`
        );
      }
      if (recordedOrder && (eventName === 'refund.created' || eventName === 'refund.processed')) {
        recordedOrder.status = 'refunded';
        recordedOrder.updatedAt = new Date().toISOString();
      } else if (recordedOrder && eventName === 'payment.failed') {
        recordedOrder.status = 'failed';
        recordedOrder.updatedAt = new Date().toISOString();
      }
    }
  }

  state.userLastEventTimestamp[correlationKey] = eventCreatedAt;
  state.processedEventIds[eventId] = {
    event: eventName,
    processedAt: new Date().toISOString(),
    outcome: 'processed',
  };
  saveBillingState();

  console.log(`[BillingWebhook] eventId=${eventId} event=${eventName} correlation=${correlationKey} outcome=processed`);
  return {
    status: 200,
    body: { received: true, outcome: 'processed', eventId, event: eventName },
  };
}
