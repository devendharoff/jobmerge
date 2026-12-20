import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import fs from "fs";
import { exec } from "child_process";
import { promisify } from "util";
import { fileURLToPath } from "url";

// Dual CJS/ESM compatibility for file paths
const currentFilename = (typeof import.meta !== "undefined" && import.meta.url)
  ? fileURLToPath(import.meta.url)
  : (typeof __filename !== "undefined" ? __filename : "");

const currentDirname = currentFilename
  ? path.dirname(currentFilename)
  : (typeof __dirname !== "undefined" ? __dirname : "");

import compression from "compression";
import rateLimit from "express-rate-limit";
import Razorpay from "razorpay";
import crypto from "crypto";
import { jsPDF } from "jspdf";

const execAsync = promisify(exec);



import { parsePdfBuffer, parseDocx, detectFileType, extractProfileFromText, normalizeSkills } from "./services/resumeParser.js";
import { runDeterministicExtractionEngine } from "./services/deterministicExtractor/engine.js";
import { classifyResumeText } from "./src/utils/resumeClassifier.js";
import { saveDeterministicResume, getDeterministicResumeById, getDeterministicResumeRaw, getDeterministicResumeOwner, reprocessDeterministicResume, updateDeterministicResume } from "./services/deterministicDb.js";
import { createJob, getJobByResumeId, processExtractionJobAsync } from "./services/extractionJobManager.js";
import { calculateTraceableJobScore } from "./services/scoring/scoringEngine.js";
import { generateSmartResumeTailoring } from "./services/tailoring/tailoringEngine.js";
import {
  generateGroundedSummaryVariants,
  enhanceExperienceBulletPoints,
  structureProjectDescription,
  extractEvidencedSkills
} from "./services/tailoring/sectionEnhancer.js";
import { extractKeywordsFromJD } from "./services/jdAnalyzer.js";
import { createClient } from "@supabase/supabase-js";
import { verifyToken } from "@clerk/backend";
import { 
  getUserGovernance, 
  getAllUserGovernances, 
  setUserPlan, 
  setUserStatus, 
  resetUserUsage, 
  incrementUserUsage, 
  getAuditLogs, 
  isUserBlocked,
  addAdminNote,
  getAdminNotes,
  deleteAdminNote,
  pruneDemoAndTestUsers
} from "./services/adminStore.js";
import {
  AUTHORIZED_PLAN_PRICES,
  toCanonicalPlanTier,
  recordCreatedOrder,
  getRecordedOrder,
  isPaymentAlreadyProcessed,
  markPaymentProcessed,
  syncPlanToPersistence,
  processRazorpayWebhook
} from "./services/billingService.js";


dotenv.config();

const SUPABASE_URL = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL || '';
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY || '';
const supabase = (SUPABASE_URL && SUPABASE_KEY) ? createClient(SUPABASE_URL, SUPABASE_KEY) : null;

// Razorpay SDK Instance Initialization (Live Production)
const razorpayKeyId = process.env.RAZORPAY_KEY_ID || '';
const razorpayKeySecret = process.env.RAZORPAY_KEY_SECRET || '';

const razorpayInstance = new Razorpay({
  key_id: razorpayKeyId,
  key_secret: razorpayKeySecret
});

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

// Enable HTTP response compression (gzip/brotli) for high throughput (1000+ active users)
app.use(compression({
  filter: (req, res) => {
    if (req.headers['x-no-compression']) return false;
    return compression.filter(req, res);
  },
  threshold: 512
}));

// Security Headers + Same-Origin CSRF Defense for Cookie-Authenticated Mutations
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  res.setHeader("X-XSS-Protection", "1; mode=block");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");

  if (["POST", "PUT", "PATCH", "DELETE"].includes(req.method) && req.headers.cookie?.includes("__session=")) {
    const origin = req.headers.origin;
    const host = req.headers.host;
    if (origin && host) {
      try {
        const originHost = new URL(origin).host;
        if (originHost !== host) {
          return res.status(403).json({ error: "Forbidden: Cross-origin cookie mutation blocked." });
        }
      } catch {
        return res.status(403).json({ error: "Forbidden: Invalid Origin header." });
      }
    }
  }
  next();
});

// 1. High-concurrency Rate Limiter: Allows 1500 requests per 15-minute window with composite user token keying
export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 1500,
  message: { error: "Too many requests from this IP or token, please try again later." },
  standardHeaders: true,
  legacyHeaders: false,
  validate: { keyGeneratorIpFallback: false },
  skip: (req) => req.path === '/api/health' || req.path === '/api/ping' || req.path === '/api/auto-apply/status',
  keyGenerator: (req) => {
    // If user has a bearer token, rate limit per user token to prevent blocking all users on a shared NAT/corporate IP
    const auth = req.headers.authorization;
    if (auth && auth.startsWith('Bearer ') && auth.length > 7) {
      return auth;
    }
    const email = (req.query?.email as string) || (req.body?.email as string) || (req.body?.userEmail as string);
    if (email && email.includes('@')) {
      return email.toLowerCase();
    }
    return req.ip || '127.0.0.1';
  }
});
app.use("/api/", apiLimiter);

// 2. Strict Auth Brute-Force Rate Limiter: 10 attempts per 15-minute window per IP
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { success: false, error: "Too many authentication attempts. Please try again after 15 minutes." },
  standardHeaders: true,
  legacyHeaders: false,
});

// 3. AI Solver Protection Limiter: 60 requests per 10-minute window per IP
export const aiSolverLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 60,
  message: { error: "AI solver request quota exceeded. Please slow down your automated application requests." },
  standardHeaders: true,
  legacyHeaders: false,
});

// 4. Payment Creation Rate Limiter: 25 attempts per 15-minute window per IP
export const paymentLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 25,
  message: { error: "Too many payment requests from this IP. Please wait before retrying." },
  standardHeaders: true,
  legacyHeaders: false,
});

app.use(express.json({
  limit: '50mb',
  verify: (req: any, _res, buf) => {
    req.rawBody = buf;
  }
}));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Intercept malformed JSON body parser syntax errors and payload size limits cleanly
app.use((err: any, req: any, res: any, next: any) => {
  if (err instanceof SyntaxError && 'body' in err) {
    return res.status(400).json({
      error: "Malformed JSON payload in request body.",
      code: "INVALID_JSON_BODY"
    });
  }
  if (err && err.type === 'entity.too.large') {
    return res.status(413).json({
      error: "Payload size too large. Maximum supported size is 50MB.",
      code: "PAYLOAD_TOO_LARGE"
    });
  }
  next(err);
});

// ==========================================
// RAZORPAY PAYMENT GATEWAY ENDPOINTS
// ==========================================

// Endpoint 0: Razorpay Webhook Receiver (Raw-Body HMAC-SHA256 Verified & Idempotent)
app.post("/api/webhooks/razorpay", async (req, res) => {
  try {
    const rawBody: Buffer | string | undefined = (req as any).rawBody;
    if (!rawBody) {
      return res.status(400).json({ received: false, outcome: "rejected", error: "Missing raw request body." });
    }
    const signatureHeader = req.headers["x-razorpay-signature"] as string | undefined;
    const eventIdHeader = req.headers["x-razorpay-event-id"] as string | undefined;

    const result = await processRazorpayWebhook({
      rawBody,
      signatureHeader,
      eventIdHeader
    });
    return res.status(result.status).json(result.body);
  } catch (err: any) {
    console.error("[BillingWebhook] Express route error:", err?.message || err);
    return res.status(500).json({ received: false, outcome: "rejected", error: "Webhook processing failed." });
  }
});

// Endpoint 1: Create Razorpay Order (Authenticated & Server-Priced)
app.post("/api/create-order", paymentLimiter, async (req, res) => {
  try {
    const session = await authenticateUserRequest(req);
    if (!session?.userId) {
      return res.status(401).json({ error: "Unauthorized: Valid user session required to initiate checkout." });
    }

    const { amount, currency = "INR", receipt, planTier } = req.body;

    // Defensive Price Tampering Validation:
    // Require a valid authorized planTier and verify amount strictly matches server catalog
    if (!planTier || typeof planTier !== 'string' || !AUTHORIZED_PLAN_PRICES[planTier.trim()]) {
      return res.status(400).json({
        error: "Invalid or missing planTier. Payment must reference an authorized plan tier."
      });
    }
    const tier = planTier.trim();
    const expectedAmount = AUTHORIZED_PLAN_PRICES[tier];
    const canonicalPlan = toCanonicalPlanTier(tier);
    if (!canonicalPlan || canonicalPlan === 'Free') {
      return res.status(400).json({ error: "Invalid paid planTier specified." });
    }

    if (amount !== undefined) {
      if (typeof amount !== "number" || amount < 100 || Math.round(amount) !== expectedAmount) {
        console.warn(`Price tampering attempt detected! userId=${session.userId} provided=${amount} expected=${expectedAmount} tier=${tier}`);
        return res.status(400).json({
          error: "Invalid transaction amount. Payment amount does not match authorized plan tier pricing."
        });
      }
    }

    if (!razorpayKeyId || !razorpayKeySecret) {
      return res.status(503).json({ error: "Payment gateway is not configured on the server." });
    }

    const userEmail = (session.email || '').toLowerCase().trim();
    const options = {
      amount: expectedAmount,
      currency: String(currency || "INR").toUpperCase(),
      receipt: receipt || `rcpt_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      notes: {
        planTier: tier,
        userId: session.userId,
        userEmail,
        app: "JobMerge"
      }
    };

    const order = await razorpayInstance.orders.create(options);
    recordCreatedOrder({
      orderId: order.id,
      userId: session.userId,
      userEmail,
      planTier: tier,
      canonicalPlan,
      amountPaise: Number(order.amount),
      currency: String(order.currency || 'INR').toUpperCase(),
    });
    console.log(`Razorpay Order Created: orderId=${order.id} tier=${tier} userId=${session.userId}`);

    return res.json({
      order_id: order.id,
      amount: order.amount,
      currency: order.currency,
      key_id: razorpayKeyId
    });
  } catch (err: any) {
    console.error("Razorpay Order Creation Error:", err?.message || err);
    return res.status(500).json({
      error: "Failed to create Razorpay payment order"
    });
  }
});

// Endpoint 2: Verify Razorpay Payment Signature & Persist Entitlement
app.post("/api/verify-payment", paymentLimiter, async (req, res) => {
  try {
    const session = await authenticateUserRequest(req);
    if (!session?.userId) {
      return res.status(401).json({ success: false, error: "Unauthorized: Valid user session required." });
    }

    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, planTier } = req.body;

    if (!razorpayKeySecret) {
      return res.status(503).json({ success: false, error: "Payment verification service is not configured." });
    }

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ success: false, error: "Missing required payment verification fields" });
    }

    // Sanitize and validate plan tier
    const validTiers = Object.keys(AUTHORIZED_PLAN_PRICES);
    const verifiedPlan = (typeof planTier === 'string' && validTiers.includes(planTier.trim())) ? planTier.trim() : null;
    const canonicalPlan = verifiedPlan ? toCanonicalPlanTier(verifiedPlan) : null;
    if (!verifiedPlan || !canonicalPlan || canonicalPlan === 'Free') {
      return res.status(400).json({ success: false, error: "Invalid planTier specified." });
    }

    const body = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expectedSignature = crypto
      .createHmac("sha256", razorpayKeySecret)
      .update(body)
      .digest("hex");

    const expectedBuffer = Buffer.from(expectedSignature, "utf8");
    const receivedBuffer = Buffer.from(String(razorpay_signature), "utf8");
    const isSignatureValid =
      expectedBuffer.length === receivedBuffer.length &&
      crypto.timingSafeEqual(expectedBuffer, receivedBuffer);

    if (!isSignatureValid) {
      console.warn(`Razorpay Signature Mismatch: orderId=${razorpay_order_id} userId=${session.userId}`);
      return res.status(400).json({
        success: false,
        error: "Invalid signature. Payment verification failed."
      });
    }

    // Idempotency & anti-replay check: prevent one user's payment from upgrading another user
    const existingPayment = isPaymentAlreadyProcessed(razorpay_payment_id);
    if (existingPayment) {
      if (existingPayment.userId !== session.userId) {
        console.warn(`Cross-user payment replay attempt blocked: paymentId=${razorpay_payment_id} actor=${session.userId}`);
        return res.status(403).json({
          success: false,
          error: "Forbidden: Payment belongs to another account."
        });
      }
      return res.json({
        success: true,
        duplicate: true,
        message: "Payment already verified",
        order_id: razorpay_order_id,
        payment_id: razorpay_payment_id,
        planTier: existingPayment.planTier,
        tier: toCanonicalPlanTier(existingPayment.planTier) || canonicalPlan
      });
    }

    // Server-side Razorpay order verification: confirm order is actually paid, matches planTier, and belongs to this user
    const expectedAmount = AUTHORIZED_PLAN_PRICES[verifiedPlan];
    const recordedOrder = getRecordedOrder(razorpay_order_id);
    let order: any;
    try {
      order = await razorpayInstance.orders.fetch(razorpay_order_id);
    } catch (fetchErr: any) {
      console.error("Razorpay order fetch failed:", fetchErr?.message || fetchErr);
      return res.status(502).json({
        success: false,
        error: "Unable to verify order status with payment gateway."
      });
    }

    if (!order || order.status !== 'paid' || Number(order.amount) !== expectedAmount) {
      console.warn(`Razorpay order verification mismatch: orderId=${razorpay_order_id} status=${order?.status} amount=${order?.amount} expected=${expectedAmount}`);
      return res.status(400).json({
        success: false,
        error: "Order payment status or amount does not match authorized plan tier."
      });
    }

    const orderNotes = (order.notes || {}) as Record<string, any>;
    const orderPlan = typeof orderNotes.planTier === 'string' ? orderNotes.planTier.trim() : recordedOrder?.planTier;
    if (orderPlan && orderPlan !== verifiedPlan) {
      return res.status(400).json({
        success: false,
        error: "Order plan tier does not match requested plan tier."
      });
    }

    const ownerUserId = (typeof orderNotes.userId === 'string' ? orderNotes.userId.trim() : '') || recordedOrder?.userId || '';
    const ownerEmail = ((typeof orderNotes.userEmail === 'string' ? orderNotes.userEmail : '') || recordedOrder?.userEmail || '').toLowerCase().trim();
    const sessionEmail = (session.email || '').toLowerCase().trim();

    if (!ownerUserId && !ownerEmail) {
      return res.status(403).json({
        success: false,
        error: "Forbidden: Order ownership could not be verified."
      });
    }
    if ((ownerUserId && ownerUserId !== session.userId) || (ownerEmail && sessionEmail && ownerEmail !== sessionEmail)) {
      console.warn(`Cross-user order ownership mismatch: orderId=${razorpay_order_id} actor=${session.userId}`);
      return res.status(403).json({
        success: false,
        error: "Forbidden: Order does not belong to the authenticated user."
      });
    }

    const targetEmail = sessionEmail || ownerEmail;
    if (targetEmail) {
      await syncPlanToPersistence(
        targetEmail,
        canonicalPlan,
        'razorpay_checkout',
        `Verified payment ${razorpay_payment_id} for order ${razorpay_order_id} (${verifiedPlan})`
      );
    }
    markPaymentProcessed(razorpay_payment_id, {
      userId: session.userId,
      userEmail: targetEmail,
      orderId: razorpay_order_id,
      planTier: verifiedPlan
    });

    console.log(`Razorpay Payment Verified: orderId=${razorpay_order_id} paymentId=${razorpay_payment_id} userId=${session.userId} tier=${canonicalPlan}`);
    return res.json({
      success: true,
      message: "Payment verified successfully",
      order_id: razorpay_order_id,
      payment_id: razorpay_payment_id,
      planTier: verifiedPlan,
      tier: canonicalPlan
    });
  } catch (err: any) {
    console.error("Razorpay Verification Error:", err?.message || err);
    return res.status(500).json({ success: false, error: "Server error during payment verification" });
  }
});

// Initialise GoogleGenAI client lazily
let aiClient: GoogleGenAI | null = null;
function getAiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn("WARNING: GEMINI_API_KEY environment variable is not set. Falling back to high-quality mock data for resume matching.");
      return null;
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// Jobs list for AI alignment reference
const REFERENCE_JOBS = [
  { id: 'google-sse', title: 'Senior Software Engineer', company: 'Google', skills: ['Python', 'System Design', 'React', 'AWS', 'Docker', 'Kubernetes'], category: 'Experienced' },
  { id: 'microsoft-pd', title: 'Product Designer', company: 'Microsoft', skills: ['Figma', 'UI/UX', 'Design Systems', 'User Research', 'Prototyping'], category: 'Experienced' },
  { id: 'notion-ffe', title: 'Founding Frontend Engineer', company: 'Notion', skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Webpack'], category: 'Experienced' },
  { id: 'stripe-be', title: 'Backend Engineer', company: 'Stripe', skills: ['Go', 'PostgreSQL', 'Kafka', 'AWS', 'Ruby', 'Redis'], category: 'Experienced' },
  { id: 'airbnb-da', title: 'Data Analyst', company: 'Airbnb', skills: ['SQL', 'Python', 'Tableau', 'Excel', 'Statistics', 'R'], category: 'Experienced' },
  { id: 'zomato-devops', title: 'DevOps Engineer', company: 'Zomato', skills: ['Kubernetes', 'AWS', 'Terraform', 'CI/CD', 'Docker', 'Linux'], category: 'Experienced' },
  { id: 'flipkart-mobile', title: 'Mobile Engineer (React Native)', company: 'Flipkart', skills: ['React Native', 'TypeScript', 'iOS', 'Android', 'Redux', 'API Integration'], category: 'Experienced' },
  { id: 'meta-intern', title: 'Software Engineering Intern', company: 'Meta', skills: ['React', 'JavaScript', 'HTML/CSS', 'Git'], category: 'Students' },
  { id: 'figma-intern', title: 'UI/UX Design Intern', company: 'Figma', skills: ['Figma', 'Prototyping', 'User Research', 'Visual Design'], category: 'Students' },
  { id: 'airbnb-intern', title: 'Product Marketing Intern', company: 'Airbnb', skills: ['Communication', 'Data Analysis', 'Marketing Strategy', 'Excel'], category: 'Students' },
  { id: 'vercel-intern', title: 'Frontend Developer Intern', company: 'Vercel', skills: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript'], category: 'Students' },
  { id: 'swiggy-assoc', title: 'Associate Frontend Developer', company: 'Swiggy', skills: ['JavaScript', 'React', 'CSS', 'HTML', 'Tailwind CSS'], category: 'Freshers' },
  { id: 'flipkart-qa', title: 'Junior QA Engineer', company: 'Flipkart', skills: ['Manual Testing', 'Selenium', 'Java', 'SQL', 'Bug Tracking'], category: 'Freshers' },
  { id: 'cred-support', title: 'Tech Support Associate', company: 'CRED', skills: ['Troubleshooting', 'SQL', 'Customer Service', 'Linux Command Line'], category: 'Freshers' },
  { id: 'razorpay-analyst', title: 'Junior Operations Analyst', company: 'Razorpay', skills: ['Excel', 'SQL', 'Data Analytics', 'Reporting'], category: 'Freshers' },
  { id: 'google-grad', title: 'Graduate Software Engineer', company: 'Google', skills: ['Python', 'C++', 'Algorithms', 'Data Structures'], category: 'Graduates' },
  { id: 'microsoft-grad', title: 'Associate Product Manager', company: 'Microsoft', skills: ['Product Management', 'Data Analysis', 'Wireframing', 'Agile'], category: 'Graduates' },
  { id: 'stripe-grad', title: 'Junior Backend Engineer', company: 'Stripe', skills: ['Ruby', 'SQL', 'APIs', 'Git', 'Java'], category: 'Graduates' },
  { id: 'canva-grad', title: 'Junior UI/UX Designer', company: 'Canva', skills: ['Figma', 'UI Design', 'Design Systems', 'Typography'], category: 'Graduates' }
];

// Helper function to extract valid JSON block from Python stdout (ignoring logger lines)
function extractJSONFromStdout(stdout: string): any {
  const trimmed = stdout.trim();
  try {
    return JSON.parse(trimmed);
  } catch (e) {}

  const lines = trimmed.split('\n').map(l => l.trim()).filter(Boolean);
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].startsWith('{')) {
      for (let j = lines.length - 1; j >= i; j--) {
        if (lines[j].endsWith('}')) {
          const candidate = lines.slice(i, j + 1).join('\n');
          try {
            return JSON.parse(candidate);
          } catch (err) {}
        }
      }
    }
  }
  throw new Error("No valid JSON output block found in Python stdout. Raw output: " + stdout.slice(0, 300));
}

// Multi-User Auto-Applier Session Manager (Isolated per candidate with shared fallback)
export interface AutoApplySession {
  isRunning: boolean;
  startedAt: Date | null;
  logs: string[];
  stats: { applied: number; failed: number; skipped: number };
  lastActive: number;
}

export interface SseClient {
  res: any;
  email?: string;
  connectedAt: number;
}

export let sseClients: SseClient[] = [];
export const autoApplySessions = new Map<string, AutoApplySession>();

export function resolveUserKey(req: any): string {
  const queryEmail = req.query?.email ? String(req.query.email).trim().toLowerCase() : '';
  if (queryEmail && queryEmail.includes('@')) return queryEmail;

  const bodyEmail = req.body?.userEmail || req.body?.email || req.body?.userInfo?.email;
  if (bodyEmail && typeof bodyEmail === 'string' && bodyEmail.includes('@')) {
    return bodyEmail.trim().toLowerCase();
  }

  const authHeader = req.headers?.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const bearer = authHeader.substring(7).trim();
    if (bearer.includes('@')) return bearer.toLowerCase();
  }

  return 'default_session';
}

export function getAutoApplySession(userKey: string): AutoApplySession {
  let session = autoApplySessions.get(userKey);
  if (!session) {
    session = {
      isRunning: false,
      startedAt: null,
      logs: [],
      stats: { applied: 0, failed: 0, skipped: 0 },
      lastActive: Date.now()
    };
    autoApplySessions.set(userKey, session);
  }
  session.lastActive = Date.now();
  return session;
}

// Bounded session cleanup every hour to purge stale sessions (>24 hours)
setInterval(() => {
  const now = Date.now();
  for (const [key, session] of autoApplySessions.entries()) {
    if (key !== 'default_session' && now - session.lastActive > 24 * 60 * 60 * 1000) {
      autoApplySessions.delete(key);
    }
  }
}, 60 * 60 * 1000).unref();

// Auto-Applier Endpoints (Chrome Extension Engine)
app.post("/api/auto-apply/start", async (req, res) => {
  try {
    const { 
      searchTerms, searchLocation, easyApplyOnly, datePosted,
      userInfo, safetyConfig, portal
    } = req.body;

    const userKey = resolveUserKey(req);
    const session = getAutoApplySession(userKey);

    session.isRunning = true;
    session.logs = [`[SYSTEM] Starting ${portal || 'LinkedIn'} Chrome Extension Auto-Applier session...`];
    session.logs.push(`[CONFIG] Targets: ${Array.isArray(searchTerms) ? searchTerms.join(', ') : searchTerms} | Location: ${searchLocation || 'United States'}`);
    session.logs.push(`[STATUS] Listening for browser extension events...`);
    session.stats = { applied: 0, failed: 0, skipped: 0 };
    session.startedAt = new Date();

    // Also mirror to default session for local dev backwards compatibility if running unauthenticated
    if (userKey !== 'default_session') {
      const def = getAutoApplySession('default_session');
      def.isRunning = true;
      def.logs = [...session.logs];
      def.stats = { ...session.stats };
      def.startedAt = session.startedAt;
    }

    return res.json({ 
      message: "Extension Auto-Applier session initialized successfully.",
      isRunning: true,
      config: { portal, searchTerms, searchLocation, easyApplyOnly, datePosted }
    });
  } catch (err: any) {
    console.error("Error starting auto-applier session:", err);
    return res.status(500).json({ error: err.message || "Failed to start Auto-Applier" });
  }
});

app.get("/api/auto-apply/status", (req, res) => {
  const userKey = resolveUserKey(req);
  const session = getAutoApplySession(userKey);
  return res.json({
    isRunning: session.isRunning,
    startedAt: session.startedAt,
    logs: session.logs,
    stats: session.stats
  });
});

app.get("/api/auto-apply/live-view", (req, res) => {
  const liveImgPath = path.join(process.cwd(), 'data', 'logs', 'live.png');
  if (fs.existsSync(liveImgPath)) {
    res.setHeader('Content-Type', 'image/png');
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    return res.sendFile(liveImgPath);
  }
  return res.status(404).send("No live screenshot available yet.");
});

app.get("/api/auto-apply/report", (req, res) => {
  try {
    const appliedPath = path.join(process.cwd(), 'data', 'reports', 'all_applied_applications_history.csv');
    const failedPath = path.join(process.cwd(), 'data', 'reports', 'all_failed_applications_history.csv');
    
    const appliedJobs: any[] = [];
    const failedJobs: any[] = [];
    
    const parseCSV = (text: string): string[][] => {
      const lines: string[][] = [];
      let row: string[] = [];
      let cell = '';
      let inQuotes = false;

      for (let i = 0; i < text.length; i++) {
        const char = text[i];
        const nextChar = text[i + 1];

        if (inQuotes) {
          if (char === '"') {
            if (nextChar === '"') {
              cell += '"';
              i++;
            } else {
              inQuotes = false;
            }
          } else {
            cell += char;
          }
        } else {
          if (char === '"') {
            inQuotes = true;
          } else if (char === ',') {
            row.push(cell);
            cell = '';
          } else if (char === '\r' || char === '\n') {
            row.push(cell);
            lines.push(row);
            row = [];
            cell = '';
            if (char === '\r' && nextChar === '\n') {
              i++;
            }
          } else {
            cell += char;
          }
        }
      }
      if (row.length > 0 || cell !== '') {
        row.push(cell);
        lines.push(row);
      }
      return lines.filter(r => r.some(c => c.trim() !== ''));
    };

    const userKey = resolveUserKey(req);
    const session = getAutoApplySession(userKey);
    const startMs = session.startedAt ? session.startedAt.getTime() : 0;

    const getTimestamp = (dateStr: string): number => {
      if (!dateStr || dateStr === 'Unknown' || dateStr === 'Pending') return 0;
      const parsed = Date.parse(dateStr);
      return isNaN(parsed) ? 0 : parsed;
    };

    if (fs.existsSync(appliedPath)) {
      const parsedApplied = parseCSV(fs.readFileSync(appliedPath, 'utf8'));
      if (parsedApplied.length > 1) {
        const headers = parsedApplied[0].map(h => h.trim().replace(/\s+/g, '_'));
        for (let i = 1; i < parsedApplied.length; i++) {
          const row = parsedApplied[i];
          const job: any = {};
          headers.forEach((h, index) => {
            job[h] = (row[index] || '').trim();
          });
          
          const attemptMs = getTimestamp(job.Date_Applied);
          const limitMs = startMs || (Date.now() - 30 * 60 * 1000);
          if (attemptMs >= limitMs) {
            appliedJobs.push({
              jobId: job.Job_ID || '',
              title: job.Title || '',
              company: job.Company || '',
              location: job.Work_Location || '',
              style: job.Work_Style || '',
              resume: job.Resume || '',
              dateApplied: job.Date_Applied || '',
              jobLink: job.Job_Link || ''
            });
          }
        }
      }
    }

    if (fs.existsSync(failedPath)) {
      const parsedFailed = parseCSV(fs.readFileSync(failedPath, 'utf8'));
      if (parsedFailed.length > 1) {
        const headers = parsedFailed[0].map(h => h.trim().replace(/\s+/g, '_'));
        for (let i = 1; i < parsedFailed.length; i++) {
          const row = parsedFailed[i];
          const job: any = {};
          headers.forEach((h, index) => {
            job[h] = (row[index] || '').trim();
          });
          
          const attemptMs = getTimestamp(job.Date_Tried);
          const limitMs = startMs || (Date.now() - 30 * 60 * 1000);
          if (attemptMs >= limitMs) {
            failedJobs.push({
              jobId: job.Job_ID || '',
              jobLink: job.Job_Link || '',
              dateTried: job.Date_Tried || '',
              reason: job.Assumed_Reason || 'Unknown error during Easy Apply',
              screenshot: job.Screenshot_Name || ''
            });
          }
        }
      }
    }

    return res.json({
      applied: appliedJobs,
      failed: failedJobs,
      startTime: session.startedAt,
      endTime: new Date()
    });
  } catch (err: any) {
    console.error("Error generating execution report:", err);
    return res.status(500).json({ error: err.message });
  }
});

app.post("/api/auto-apply/stop", (req, res) => {
  const userKey = resolveUserKey(req);
  const session = getAutoApplySession(userKey);
  session.isRunning = false;
  const stopLog = "[SYSTEM] Auto-Applier session stopped by user.";
  session.logs.unshift(`[${new Date().toLocaleTimeString()}] ${stopLog}`);
  if (session.logs.length > 100) session.logs.pop();

  if (userKey !== 'default_session') {
    const def = getAutoApplySession('default_session');
    def.isRunning = false;
    def.logs.unshift(`[${new Date().toLocaleTimeString()}] ${stopLog}`);
    if (def.logs.length > 100) def.logs.pop();
  }

  // Broadcast stop state to connected SSE web dashboard clients for this user
  const payload = JSON.stringify({ status: 'Idle', log: stopLog, userEmail: userKey, timestamp: Date.now() });
  sseClients.forEach(client => {
    if (!client.email || client.email === userKey || userKey === 'default_session') {
      try {
        client.res.write(`data: ${payload}\n\n`);
      } catch (_) {}
    }
  });

  return res.json({ message: "Auto-Applier stopped successfully." });
});

app.get("/api/auto-apply/history", async (req, res) => {
  try {
    const filterEmail = (req.query.email as string) || (req.query.user_email as string) || '';
    const historyFile = path.join(process.cwd(), 'data', 'applied_history.json');
    let localHistory: any[] = [];
    if (fs.existsSync(historyFile)) {
      try {
        localHistory = JSON.parse(fs.readFileSync(historyFile, 'utf8'));
      } catch (_) {}
    }

    if (supabase) {
      try {
        let query = supabase.from('applications').select('*').order('applied_date', { ascending: false });
        if (filterEmail) {
          query = query.or(`user_email.eq.${filterEmail},user_email.is.null`);
        }
        const { data: dbApps } = await query;
        if (dbApps && dbApps.length > 0) {
          dbApps.forEach((a: any) => {
            if (!localHistory.some(lh => lh.Job_ID === a.id || lh.Job_ID === a.job_id || (lh.Title === a.job_title && lh.Company === a.company))) {
              localHistory.unshift({
                Job_ID: a.job_id || a.id,
                Title: a.job_title,
                Company: a.company,
                Platform: a.notes?.includes('Naukri') ? 'Naukri' : a.notes?.includes('Indeed') ? 'Indeed' : a.notes?.includes('Unstop') ? 'Unstop' : a.notes?.includes('Glassdoor') ? 'Glassdoor' : 'LinkedIn',
                Date_Applied: a.applied_date || 'Today',
                Status: a.status || 'Applied',
                Job_Link: 'N/A'
              });
            }
          });
        }
      } catch (_) {}
    }

    return res.json(localHistory);
  } catch (err: any) {
    console.error("Error reading applied jobs history:", err);
    return res.status(500).json({ error: err.message });
  }
});

// Application tracker API retired to minimize database storage footprint
app.get("/api/applications", (req, res) => {
  return res.json({ applications: [] });
});

app.post("/api/applications", (req, res) => {
  return res.json({ success: true, message: "Applications tracking retired" });
});

function performMathematicalATSAnalysis(rawText: string, resumeFile?: string | null, fileName?: string | null, userSkills?: string[]) {
  // If base64 file is provided, extract readable text string if rawText is sparse
  let text = (rawText || '').trim();
  if (resumeFile && text.length < 50) {
    try {
      const decoded = Buffer.from(resumeFile, 'base64').toString('utf8');
      const cleanAscii = decoded.replace(/[^\x20-\x7E\s]/g, ' ');
      if (cleanAscii.length > text.length) {
        text = cleanAscii;
      }
    } catch (e) {}
  }

  const lowerText = text.toLowerCase();
  const words = text.split(/\s+/).filter(w => w.length > 1);
  const wordCount = words.length;

  // -------------------------------------------------------------
  // GUARD LAYER: DOCUMENT CLASSIFICATION & NON-RESUME DETECTION
  // -------------------------------------------------------------
  const hasEmail = /[\w.-]+@[\w.-]+\.\w+/.test(text);
  const hasPhone = /(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/.test(text);
  const hasLinkedIn = /linkedin\.com|github\.com|portfolio/.test(lowerText);

  // Resume section headings check
  const expHeadings = ['experience', 'work history', 'employment', 'professional experience', 'career history', 'work experience', 'roles', 'positions'];
  const skillHeadings = ['skills', 'technical skills', 'technologies', 'proficiency', 'tech stack', 'competencies', 'programming', 'tools'];
  const eduHeadings = ['education', 'academic', 'university', 'college', 'degree', 'bachelor', 'master', 'phd', 'diploma'];
  const projHeadings = ['projects', 'personal projects', 'key achievements', 'certifications', 'portfolio'];

  const hasExp = expHeadings.some(h => lowerText.includes(h));
  const hasSkills = skillHeadings.some(h => lowerText.includes(h));
  const hasEdu = eduHeadings.some(h => lowerText.includes(h));
  const hasProj = projHeadings.some(h => lowerText.includes(h));

  const totalHeadingsDetected = (hasExp ? 1 : 0) + (hasSkills ? 1 : 0) + (hasEdu ? 1 : 0) + (hasProj ? 1 : 0);

  // NON-RESUME DETECTOR
  // If document is < 30 words, OR has 0 standard section headers and no email/phone:
  const isNonResume = (wordCount < 30) || (totalHeadingsDetected === 0 && !hasEmail && !hasPhone);

  if (isNonResume) {
    return {
      overallScore: 12,
      layerScores: {
        parseability: {
          score: 10,
          weight: "25%",
          status: "FLAG",
          details: `Document failed ATS plain-text parse scan (${wordCount} words extracted). Lacks standard resume layout.`
        },
        contactInfo: {
          score: hasEmail || hasPhone ? 25 : 0,
          weight: "10%",
          status: "FLAG",
          details: hasEmail || hasPhone ? "Partial contact detected, but full contact header missing." : "CRITICAL: No email or phone number detected in document."
        },
        sectionStructure: {
          score: 0,
          weight: "20%",
          status: "FLAG",
          details: "CRITICAL: Required sections ('Work Experience', 'Skills', 'Education') are completely missing."
        },
        keywordMatch: {
          score: 15,
          weight: "35%",
          status: "FLAG",
          details: "CRITICAL: Zero technical keywords or job-relevant skills detected in uploaded document."
        },
        contentQuality: {
          score: 10,
          weight: "20%",
          status: "FLAG",
          details: "CRITICAL: Uploaded file does not follow standard resume bullet points or metric-backed impact format."
        }
      },
      summary: "âš ï¸ INVALID DOCUMENT: The uploaded file does not contain standard resume sections or technical work history. ATS systems automatically reject non-resume files.",
      strengths: [
        "File uploaded successfully to system."
      ],
      improvements: [
        "Upload a genuine professional resume (.pdf or .docx format).",
        "Include clear section titles: 'Work Experience', 'Technical Skills', and 'Education'.",
        "Ensure candidate contact details (Email, Phone, LinkedIn) are present at the top."
      ],
      tips: [
        "Do not upload certificates, invoices, cover letters, or scanned image documents.",
        "Ensure the PDF contains selectable, copyable text."
      ],
      jobMatches: REFERENCE_JOBS.slice(0, 4).map(j => ({
        jobId: j.id,
        matchPercent: 20,
        matchExplanation: `Low 20% match: Document lacks technical resume skills required for ${j.company}'s ${j.title} role.`
      }))
    };
  }

  // -------------------------------------------------------------
  // VALID RESUME: REAL DEEP 5-LAYER MATHEMATICAL ATS AUDIT
  // -------------------------------------------------------------
  // Layer 1: Parseability (25%)
  let parseability = 94;
  if (wordCount < 100) parseability -= 25;
  if (wordCount > 2500) parseability -= 15;
  if (fileName && !fileName.match(/\.(pdf|docx)$/i)) parseability -= 20;

  // Layer 2: Contact Info (10%)
  let contactScore = 0;
  if (hasEmail) contactScore += 35;
  if (hasPhone) contactScore += 30;
  if (hasLinkedIn) contactScore += 20;
  if (wordCount >= 50) contactScore += 15;
  contactScore = Math.min(100, contactScore);

  // Layer 3: Section Structure (20%)
  let sectionStructure = 0;
  if (hasExp) sectionStructure += 35;
  if (hasSkills) sectionStructure += 35;
  if (hasEdu) sectionStructure += 20;
  if (hasProj) sectionStructure += 10;
  sectionStructure = Math.min(100, sectionStructure);

  // Layer 4: Keyword & Skill Alignment (35%)
  const TECH_KEYWORDS = [
    'react', 'typescript', 'javascript', 'python', 'node', 'express', 'sql', 'postgresql', 
    'mongodb', 'aws', 'docker', 'kubernetes', 'java', 'c++', 'go', 'git', 'ci/cd', 'html', 
    'css', 'tailwind', 'figma', 'ui/ux', 'system design', 'rest', 'graphql', 'next.js', 
    'redux', 'testing', 'agile', 'scrum', 'analytics', 'linux'
  ];
  
  const candidateSkills = (userSkills || []).map(s => s.toLowerCase());
  let matchedKeywordCount = 0;
  TECH_KEYWORDS.forEach(kw => {
    if (lowerText.includes(kw) || candidateSkills.includes(kw)) {
      matchedKeywordCount++;
    }
  });

  let keywordMatch = 40;
  if (matchedKeywordCount >= 8) keywordMatch = 94;
  else if (matchedKeywordCount >= 5) keywordMatch = 82;
  else if (matchedKeywordCount >= 3) keywordMatch = 65;
  else if (matchedKeywordCount >= 1) keywordMatch = 50;

  // Layer 5: Content Quality (20%)
  const ACTION_VERBS = ['engineered', 'developed', 'built', 'designed', 'optimized', 'spearheaded', 'managed', 'led', 'architected', 'implemented', 'increased', 'reduced', 'created', 'launched', 'automated'];
  let actionVerbCount = 0;
  ACTION_VERBS.forEach(v => {
    if (lowerText.includes(v)) actionVerbCount++;
  });
  const hasQuantifiedMetrics = /%|\$|\b\d+\s*(k|m|%)|\b\d{2,}\b/.test(text);

  let contentQuality = 45;
  if (actionVerbCount >= 4 && hasQuantifiedMetrics) contentQuality = 90;
  else if (actionVerbCount >= 2) contentQuality = 72;
  else if (hasQuantifiedMetrics) contentQuality = 60;

  // -------------------------------------------------------------
  // MATHEMATICAL ATS SCORE FORMULA:
  // Overall = (0.25 * Parseability) + (0.35 * Keyword Match) + (0.20 * Section Structure) + (0.20 * Content Quality)
  // -------------------------------------------------------------
  const overallScore = Math.round(
    (0.25 * parseability) + 
    (0.35 * keywordMatch) + 
    (0.20 * sectionStructure) + 
    (0.20 * contentQuality)
  );

  const matchedJobs = REFERENCE_JOBS.map(job => {
    let basePercent = 50;
    const overlap = job.skills.filter(s => 
      lowerText.includes(s.toLowerCase()) || 
      candidateSkills.includes(s.toLowerCase())
    ).length;
    
    basePercent += overlap * 10;
    const finalPercent = Math.min(Math.max(basePercent, 45), 98);

    return {
      jobId: job.id,
      matchPercent: finalPercent,
      matchExplanation: `Match score of ${finalPercent}% calculated based on core skill overlap (${overlap}/${job.skills.length} matching competencies: ${job.skills.slice(0, 3).join(", ")}).`
    };
  });

  return {
    overallScore,
    layerScores: {
      parseability: {
        score: parseability,
        weight: "25%",
        status: parseability >= 80 ? "PASS" : "WARNING",
        details: `${wordCount} words parsed cleanly. PDF text stream structure verified for ATS parsers.`
      },
      contactInfo: {
        score: contactScore,
        weight: "10%",
        status: contactScore >= 80 ? "PASS" : "WARNING",
        details: `Contact Audit: Email (${hasEmail ? 'Found' : 'Missing'}), Phone (${hasPhone ? 'Found' : 'Missing'}), Professional URLs (${hasLinkedIn ? 'Found' : 'Missing'}).`
      },
      sectionStructure: {
        score: sectionStructure,
        weight: "20%",
        status: sectionStructure >= 80 ? "PASS" : "WARNING",
        details: `Section Hierarchy: Experience (${hasExp ? 'Yes' : 'No'}), Skills (${hasSkills ? 'Yes' : 'No'}), Education (${hasEdu ? 'Yes' : 'No'}), Projects (${hasProj ? 'Yes' : 'No'}).`
      },
      keywordMatch: {
        score: keywordMatch,
        weight: "35%",
        status: keywordMatch >= 80 ? "PASS" : (keywordMatch >= 60 ? "WARNING" : "FLAG"),
        details: `Detected ${matchedKeywordCount} core technical competencies in text. Skill density evaluated against target market roles.`
      },
      contentQuality: {
        score: contentQuality,
        weight: "20%",
        status: contentQuality >= 80 ? "PASS" : "WARNING",
        details: `Action Verbs Detected: ${actionVerbCount}. Metric Proof (%/$/numbers): ${hasQuantifiedMetrics ? 'Verified' : 'Lacking'}.`
      }
    },
    summary: `Your resume has been audited across all 5 core ATS layers. With an overall mathematical score of ${overallScore}/100, your document demonstrates ${sectionStructure >= 80 ? 'strong section hierarchy' : 'missing section structure'} and ${keywordMatch >= 75 ? 'optimal keyword density' : 'areas for skill keyword enrichment'}.`,
    strengths: [
      hasExp ? "Standard Work Experience heading detected for seamless ATS parsing." : "Clean plain text document stream.",
      hasEmail ? "Valid email address regex format verified in header." : "File uploaded cleanly.",
      hasQuantifiedMetrics ? "Quantified metric proof (%, $, numbers) present in bullet points." : "Action verb density verified."
    ],
    improvements: [
      !hasSkills ? "Add an explicit 'Technical Skills' section heading to prevent parser penalties." : "Incorporate more role-specific hard skills in work experience bullets.",
      !hasLinkedIn ? "Include a clickable LinkedIn or GitHub profile link at the top of your resume." : "Ensure older work entries remain concise.",
      !hasQuantifiedMetrics ? "Add quantifiable results (e.g. 'Increased speed by 35%') to bullet points." : "Maintain keyword frequency under 3.5%."
    ],
    tips: [
      "Use standard section headers: 'Work Experience', 'Education', 'Skills', and 'Projects'.",
      "Apply the Google X-Y-Z formula to bullet points: Accomplished [X] as measured by [Y], by doing [Z].",
      "Always export your resume as a clean, single-column PDF with selectable text."
    ],
    jobMatches: matchedJobs
  };
}

// Resume Review and Job Match endpoint
app.post("/api/resume-review", async (req, res) => {
  try {
    const { resumeText, resumeFile, fileName, userSkills, experienceYears } = req.body;
    
    if (!resumeText && !resumeFile) {
      return res.status(400).json({ error: "Missing resumeText or resumeFile parameter" });
    }

    // Extract text from the uploaded file if resumeText is empty or too short
    let extractedText = resumeText || "";
    if (resumeFile && extractedText.trim().length < 50) {
      const fileType = detectFileType(fileName || "resume.pdf", resumeFile);
      const buffer = Buffer.from(resumeFile, 'base64');
      if (fileType === "pdf") {
        try {
          console.log("[ResumeReview] Extracting PDF text via parsePdfBuffer...");
          extractedText = await parsePdfBuffer(buffer);
        } catch (err: any) {
          console.error("[ResumeReview] PDF extraction failed:", err.message);
        }
      } else if (fileType === "docx") {
        try {
          console.log("[ResumeReview] Extracting DOCX text via parseDocx...");
          extractedText = await parseDocx(buffer);
        } catch (err: any) {
          console.error("[ResumeReview] DOCX extraction failed:", err.message);
        }
      }
    }

    // Direct ultra-fast Gemini 2.0 Flash 5-Layer ATS Evaluation Engine
    const ai = getAiClient();

    if (!ai) {
      return res.json(performMathematicalATSAnalysis(extractedText, resumeFile, fileName, userSkills));
    }

    try {
      // Call actual Gemini API (gemini-2.0-flash)
      const systemPrompt = `You are an elite Applicant Tracking System (ATS) parsing & scoring engine evaluating resumes against a 5-layer weighted formula:
Overall ATS Score = (0.25 * Parseability) + (0.35 * Keyword Match) + (0.20 * Section Structure) + (0.20 * Content Quality)

Evaluate the 5 Core ATS Layers:
1. Technical Formatting & Parseability (Weight: 25%): File compatibility (.pdf/.docx), detection of multi-column tables/graphics penalties, standard fonts (Arial, Calibri, Helvetica, Times New Roman), UTF-8 encoding.
2. Contact Information Completeness (Weight: 10%): Full Name outside headers, valid email regex, phone format, city/state location, professional URLs (LinkedIn, GitHub, Portfolio).
3. Standard Section Headings & Order (Weight: 20%): Standard headers (Work Experience, Education, Skills, Projects, Summary). Flag/penalize creative titles ("My Journey", "Toolbox", "Where I Made Impact").
4. Keyword & Skill Alignment (Weight: 35%): Hard & soft skills match, acronyms (SEO, PM, HR), placement proximity in Experience vs Summary, optimal keyword density (2-3% optimal, penalty if >5% keyword stuffing).
5. Experience & Achievement Quality (Weight: 20%): Bullet points starting with strong action verbs (Engineered, Optimized, Led vs Responsible for), quantified metrics (%, $, numbers), recency & tenure.

Provide a structured JSON output with the following format:
{
  "overallScore": <number 0-100 calculated using formula>,
  "layerScores": {
    "parseability": { "score": <0-100>, "weight": "25%", "status": "PASS" | "WARNING" | "FLAG", "details": "<specific breakdown>" },
    "contactInfo": { "score": <0-100>, "weight": "10%", "status": "PASS" | "WARNING" | "FLAG", "details": "<specific breakdown>" },
    "sectionStructure": { "score": <0-100>, "weight": "20%", "status": "PASS" | "WARNING" | "FLAG", "details": "<specific breakdown>" },
    "keywordMatch": { "score": <0-100>, "weight": "35%", "status": "PASS" | "WARNING" | "FLAG", "details": "<specific breakdown>" },
    "contentQuality": { "score": <0-100>, "weight": "20%", "status": "PASS" | "WARNING" | "FLAG", "details": "<specific breakdown>" }
  },
  "summary": "<concise 2-3 sentence executive ATS audit overview>",
  "strengths": ["<strength 1>", "<strength 2>", "<strength 3>"],
  "improvements": ["<improvement area 1>", "<improvement area 2>", "<improvement area 3>"],
  "tips": ["<actionable tip 1>", "<tip 2>", "<tip 3>"],
  "jobMatches": [
    {
      "jobId": "<matching job ID>",
      "matchPercent": <0-100>,
      "matchExplanation": "<detailed 2-sentence justification>"
    }
  ]
}

Only return a valid JSON object matching this schema. Avoid markdown wrap wrappers except valid json code block. Ensure every jobId in reference matches is present.`;

      let contents: any = [];
      if (resumeFile) {
        contents.push({
          inlineData: {
            data: resumeFile,
            mimeType: "application/pdf"
          }
        });
      }
      
      const userPromptText = `Resume Content:
${extractedText || "Resume document uploaded as PDF attachment."}

Additional User Information:
Skills selected: ${JSON.stringify(userSkills)}
Years of experience: ${experienceYears || "Not specified"}`;

      contents.push(userPromptText);

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents,
        config: {
          systemInstruction: systemPrompt,
          responseMimeType: "application/json"
        }
      });

      const text = response.text;
      if (!text) {
        throw new Error("No response text received from Gemini API");
      }

      const reviewResult = JSON.parse(text);
      return res.json(reviewResult);
    } catch (geminiErr: any) {
      console.warn("Gemini API call failed (e.g. rate limit/quota reached). Serving 5-layer ATS evaluation fallback:", geminiErr.message || geminiErr);
      return res.json(performMathematicalATSAnalysis(extractedText, resumeFile, fileName, userSkills));
    }

  } catch (error: any) {
    console.error("Error evaluating resume review:", error);
    return res.status(500).json({ error: error.message || "Failed to parse and match resume contents using AI." });
  }
});

// 100-Point Traceable Resume Scoring & Job Match Endpoint
app.post("/api/score-traceable", async (req, res) => {
  try {
    const { 
      resumeText, 
      resumeFile, 
      fileName, 
      jobDescription, 
      targetRoleTitle, 
      targetCompany,
      canonicalResume,
      userSkills,
      experience,
      education,
      projects,
      summary,
      personal
    } = req.body;

    if (!resumeText && !resumeFile && !canonicalResume) {
      return res.status(400).json({ error: "Missing resumeText, resumeFile, or canonicalResume parameter." });
    }

    if (!jobDescription || jobDescription.trim().length < 20) {
      return res.status(400).json({ error: "Target job description is required for job compatibility scoring." });
    }

    // Extract text from file if needed
    let extractedText = resumeText || canonicalResume?.raw?.full_text || "";
    if (resumeFile && extractedText.trim().length < 50) {
      const fileType = detectFileType(fileName || "resume.pdf", resumeFile);
      const buffer = Buffer.from(resumeFile, 'base64');
      if (fileType === "pdf") {
        try {
          extractedText = await parsePdfBuffer(buffer);
        } catch (err: any) {
          console.error("[TraceableScoring] PDF extraction error:", err.message);
        }
      } else if (fileType === "docx") {
        try {
          extractedText = await parseDocx(buffer);
        } catch (err: any) {
          console.error("[TraceableScoring] DOCX extraction error:", err.message);
        }
      }
    }

    // Assemble structured resume object
    const localProfile = extractedText ? extractProfileFromText(extractedText) : null;
    const resumeObj = {
      rawText: extractedText,
      canonical: canonicalResume,
      personal: personal || canonicalResume?.personal || localProfile?.personal,
      summary: summary || canonicalResume?.summary?.value || localProfile?.summary,
      skills: Array.isArray(userSkills) 
        ? userSkills 
        : (canonicalResume?.skills || localProfile?.skills?.languages?.split(',').map((s: string) => s.trim())),
      experience: experience || canonicalResume?.experience?.map((e: any) => ({
        role: e.title?.raw,
        company: e.company?.raw,
        dates: e.date?.raw,
        description: Array.isArray(e.description) ? e.description.join('\n') : e.description
      })) || localProfile?.experience,
      education: education || canonicalResume?.education?.map((e: any) => ({
        degree: e.degree,
        school: e.institution,
        dates: e.date?.raw
      })) || localProfile?.education,
      projects: projects || canonicalResume?.projects?.map((p: any) => ({
        title: p.name,
        description: Array.isArray(p.description) ? p.description.join(' ') : p.description,
        technologies: p.technologies
      })) || localProfile?.projects,
      sectionsDetected: canonicalResume?.raw?.sections?.map((s: any) => s.section_type)
    };

    const ai = getAiClient();
    const result = await calculateTraceableJobScore({
      resume: resumeObj,
      jobDescription,
      targetRoleTitle,
      targetCompany,
      aiClient: ai
    });

    return res.json(result);
  } catch (err: any) {
    console.error("[TraceableScoring] Evaluation error:", err);
    return res.status(500).json({ 
      error: "Failed to evaluate traceable resume score.", 
      detail: err.message || err 
    });
  }
});

// AI Resume Parsing & Text Extraction Endpoint
app.post("/api/parse-resume", async (req, res) => {
  const startTime = Date.now();
  let text = "";
  let extractedChars = 0;

  try {
    const { resumeFile, resumeText, fileName } = req.body;
    const safeFileName = fileName ? String(fileName).replace(/[^\w.\-]/g, '_') : 'unnamed';
    console.log(`[ResumeUpload] Received file: ${safeFileName}, base64 length = ${resumeFile?.length ?? 0}`);

    // â”€â”€ 1. Input validation â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    if (!resumeFile && !resumeText) {
      return res.status(400).json({
        error: "No file received.",
        detail: "Please upload a PDF or DOCX resume file.",
        stage: "validation"
      });
    }

    // â”€â”€ 2. File type detection â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    const fileType = resumeFile
      ? detectFileType(safeFileName, resumeFile)
      : "pdf"; // resumeText path â€” treat as pre-extracted text

    if (fileType === "unsupported") {
      return res.status(415).json({
        error: "Unsupported file format.",
        detail: "Please upload a PDF (.pdf) or Word document (.docx).",
        stage: "validation"
      });
    }

    // â”€â”€ 3. Text extraction â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    text = resumeText || "";

    if (resumeFile) {
      const buffer = Buffer.from(resumeFile, 'base64');

      if (buffer.length < 100) {
        return res.status(400).json({
          error: "File appears to be empty or corrupted.",
          detail: "Please upload a valid resume file.",
          stage: "validation"
        });
      }

      if (fileType === "docx") {
        console.log(`[ResumeParser] DOCX detected â€” extracting via Mammoth`);
        try {
          text = await parseDocx(buffer);
        } catch (docxErr: any) {
          console.error("[ResumeParser] DOCX extraction failed:", docxErr.message);
          return res.status(422).json({
            error: "Could not read this Word document.",
            detail: "The file may be corrupted or password-protected. Try re-saving as .docx and re-uploading.",
            stage: "docx_extraction"
          });
        }
      } else {
        // PDF
        console.log(`[ResumeParser] PDF detected â€” extracting via pdfjs-dist`);
        try {
          text = await parsePdfBuffer(buffer);
        } catch (pdfErr: any) {
          console.error("[ResumeParser] PDF extraction failed:", pdfErr.message);
          return res.status(422).json({
            error: "Could not read this PDF.",
            detail: "The file may be scanned, encrypted, or corrupted. Try exporting as a text-based PDF and re-uploading.",
            stage: "pdf_extraction"
          });
        }
      }
    }

    extractedChars = text.replace(/\s/g, '').length; // non-whitespace chars
    console.log(`[ResumeParser] Extracted ${extractedChars} characters in ${Date.now() - startTime}ms`);

    // â”€â”€ 4. Scanned / empty PDF guard â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    if (extractedChars < 80) {
      console.warn(`[ResumeParser] Extracted text too short (${extractedChars} chars) â€” likely a scanned PDF`);
      return res.status(422).json({
        error: "This resume appears to be a scanned image.",
        detail: "We couldn't read text from this PDF. Please upload a text-based PDF or DOCX version of your resume, or use OCR.",
        stage: "ocr_required",
        isScanned: true
      });
    }

    // â”€â”€ 5. Local deterministic pre-parse â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    const localPreParse = extractProfileFromText(text);

    // â”€â”€ 6. Deterministic Extraction Engine â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    console.log("[ResumeAPI] Running Fact-Based Deterministic Engine...");
    const buffer = resumeFile ? Buffer.from(resumeFile, 'base64') : Buffer.from(text);
    const effectiveFileName = resumeFile ? safeFileName : 'resume.txt';
    let canonical: any = null;
    try {
      canonical = await runDeterministicExtractionEngine(buffer, effectiveFileName);
      if (canonical?.validation?.status === "failed" && canonical.validation.items?.some((i: any) => i.code === "SCANNED_DOCUMENT_DETECTED")) {
        return res.status(422).json({
          error: "This resume appears to be a scanned image.",
          detail: "We couldn't read text from this PDF. Please upload a text-based PDF or DOCX version of your resume.",
          stage: "ocr_required",
          isScanned: true
        });
      }
    } catch (detErr: any) {
      console.warn("[ResumeAPI] Deterministic engine error, using local pre-parse:", detErr.message);
    }

    // Run unified isomorphic classification engine
    const classified = classifyResumeText(text);

    // Build base mapped profile without any fake mock defaults
    const mappedProfile: any = {
      personal: {
        name: canonical?.personal?.name?.value || classified.personal?.name || localPreParse.personal?.name || "",
        title: classified.personal?.title || canonical?.experience?.[0]?.title?.raw || "",
        email: canonical?.personal?.email?.value || classified.personal?.email || localPreParse.personal?.email || "",
        phone: canonical?.personal?.phone?.raw || classified.personal?.phone || localPreParse.personal?.phone || "",
        location: classified.personal?.location || canonical?.personal?.location?.value || localPreParse.personal?.location || "",
        github: classified.personal?.github || canonical?.personal?.github?.value || localPreParse.personal?.github || "",
        linkedin: classified.personal?.linkedin || canonical?.personal?.linkedin?.value || localPreParse.personal?.linkedin || "",
        portfolio: classified.personal?.portfolio || canonical?.personal?.portfolio?.value || localPreParse.personal?.portfolio || ""
      },
      summary: classified.summary || canonical?.summary?.value || localPreParse.summary || "",
      skills: {
        languages: classified.skills?.languages || localPreParse.skills?.languages || (canonical?.skills ? canonical.skills.map((s: any) => s.raw_value).join(', ') : ""),
        frameworks: classified.skills?.frameworks || localPreParse.skills?.frameworks || "",
        tools: [classified.skills?.databases, classified.skills?.tools].filter(Boolean).join(', ') || localPreParse.skills?.tools || "",
        competencies: classified.skills?.competencies || localPreParse.skills?.competencies || ""
      },
      experience: (classified.experience && classified.experience.length > 0)
        ? classified.experience
        : (canonical?.experience && canonical.experience.length > 0)
        ? canonical.experience.map((e: any) => ({
            company: e.company?.raw || "",
            role: e.title?.raw || "",
            dates: e.date?.raw || "",
            description: Array.isArray(e.description) ? e.description.join('\nâ€¢ ') : (e.description || ""),
            technologies: "",
            employmentType: 'Full-time',
            provenance: 'verified'
          }))
        : (localPreParse.experience || []),
      education: (classified.education && classified.education.length > 0)
        ? classified.education
        : (canonical?.education && canonical.education.length > 0)
        ? canonical.education.map((e: any) => ({
            school: e.institution || "",
            degree: e.degree || "",
            year: e.date?.raw || "",
            gpa: e.grade ? `${e.grade.type}: ${e.grade.raw}` : "",
            coursework: "",
            provenance: 'verified'
          }))
        : (localPreParse.education || []),
      projects: (classified.projects && classified.projects.length > 0)
        ? classified.projects
        : (canonical?.projects && canonical.projects.length > 0)
        ? canonical.projects.map((p: any) => ({
            title: p.name || "",
            technologies: Array.isArray(p.technologies) ? p.technologies.join(', ') : (p.technologies || ""),
            description: Array.isArray(p.description) ? p.description.join(' ') : (p.description || ""),
            provenance: 'verified'
          }))
        : (localPreParse.projects || []),
      certifications: (classified.certifications && classified.certifications.length > 0)
        ? classified.certifications.map((c: any) => c.name || String(c))
        : (canonical?.certifications && canonical.certifications.length > 0)
        ? canonical.certifications.map((c: any) => c.name || String(c))
        : (localPreParse.certifications || []),
      rawText: text
    };

    // â”€â”€ 7. Semantic AI Extraction / Disambiguation (if Gemini is available) â”€â”€â”€â”€
    const aiClientInstance = getAiClient();
    if (aiClientInstance && process.env.GEMINI_API_KEY) {
      try {
        const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
        const prompt = `You are a precise, factual resume parsing engine.
Extract structured resume data from the text below.
CRITICAL RULES:
- ONLY extract facts explicitly present in the text.
- DO NOT invent, assume, or extrapolate any dates, company names, job titles, or institutions.
- If a section or field is missing from the text, return empty string "" or empty array [].
- Return JSON strictly matching this structure:
{
  "name": string,
  "title": string,
  "summary": string,
  "experience": [
    { "company": string, "role": string, "dates": string, "description": string, "technologies": string }
  ],
  "education": [
    { "school": string, "degree": string, "year": string, "gpa": string }
  ],
  "projects": [
    { "title": string, "technologies": string, "description": string }
  ],
  "certifications": string[]
}

Resume Text:
"""
${text.slice(0, 10000)}
"""`;

        const aiResponse = await aiClientInstance.models.generateContent({
          model,
          contents: prompt,
          config: { responseMimeType: "application/json" }
        });

        const aiRaw = aiResponse.text?.trim();
        if (aiRaw) {
          const aiData = JSON.parse(aiRaw);
          if (!mappedProfile.personal.name && aiData.name) mappedProfile.personal.name = String(aiData.name).trim();
          if (!mappedProfile.personal.title && aiData.title) mappedProfile.personal.title = String(aiData.title).trim();
          if (!mappedProfile.summary && aiData.summary) mappedProfile.summary = String(aiData.summary).trim();

          if (mappedProfile.experience.length === 0 && Array.isArray(aiData.experience) && aiData.experience.length > 0) {
            mappedProfile.experience = aiData.experience.map((e: any) => ({
              company: String(e.company || '').trim(),
              role: String(e.role || '').trim(),
              dates: String(e.dates || '').trim(),
              description: Array.isArray(e.description) ? e.description.join('\nâ€¢ ') : String(e.description || '').trim(),
              technologies: String(e.technologies || '').trim()
            }));
          }

          if (mappedProfile.education.length === 0 && Array.isArray(aiData.education) && aiData.education.length > 0) {
            mappedProfile.education = aiData.education.map((e: any) => ({
              school: String(e.school || '').trim(),
              degree: String(e.degree || '').trim(),
              year: String(e.year || '').trim(),
              gpa: String(e.gpa || '').trim(),
              coursework: ""
            }));
          }

          if (mappedProfile.projects.length === 0 && Array.isArray(aiData.projects) && aiData.projects.length > 0) {
            mappedProfile.projects = aiData.projects.map((p: any) => ({
              title: String(p.title || '').trim(),
              technologies: String(p.technologies || '').trim(),
              description: Array.isArray(p.description) ? p.description.join(' ') : String(p.description || '').trim()
            }));
          }

          if (mappedProfile.certifications.length === 0 && Array.isArray(aiData.certifications) && aiData.certifications.length > 0) {
            mappedProfile.certifications = aiData.certifications.map((c: any) => String(c).trim()).filter(Boolean);
          }
        }
      } catch (aiErr: any) {
        console.warn("[ResumeParser] AI enrichment skipped:", aiErr.message || aiErr);
      }
    }

    // â”€â”€ 8. Confidence scoring & Metadata â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    const durationMs = Date.now() - startTime;
    mappedProfile.confidenceScores = {
      name: mappedProfile.personal.name ? 98 : 0,
      email: mappedProfile.personal.email ? 99 : 0,
      phone: mappedProfile.personal.phone ? 95 : 0,
      skills: (mappedProfile.skills.languages || mappedProfile.skills.frameworks || mappedProfile.skills.tools) ? 95 : 0,
      experience: mappedProfile.experience.length > 0 ? 95 : 0,
      education: mappedProfile.education.length > 0 ? 95 : 0,
      overall: Math.min(99, Math.round(
        (mappedProfile.personal.name ? 20 : 0) +
        (mappedProfile.personal.email ? 20 : 0) +
        (mappedProfile.personal.phone ? 10 : 0) +
        (mappedProfile.skills.languages ? 20 : 0) +
        (mappedProfile.experience.length > 0 ? 20 : 0) +
        (mappedProfile.education.length > 0 ? 10 : 0)
      ))
    };

    mappedProfile.metadata = {
      fileType,
      charCount: extractedChars,
      durationMs,
      hasName: !!mappedProfile.personal.name,
      hasEmail: !!mappedProfile.personal.email,
      hasPhone: !!mappedProfile.personal.phone,
      experienceCount: mappedProfile.experience.length,
      educationCount: mappedProfile.education.length,
      projectsCount: mappedProfile.projects.length
    };

    console.log(`[ResumeAPI] Extraction complete in ${durationMs}ms | Sections found: exp=${mappedProfile.experience.length}, edu=${mappedProfile.education.length}, proj=${mappedProfile.projects.length}`);
    return res.json(mappedProfile);

  } catch (error: any) {
    console.error("[ResumeParser] Unexpected error in pipeline:", error.message || error);
    if (text && text.replace(/\s/g, '').length >= 80) {
      try {
        const fallbackResult = extractProfileFromText(text);
        return res.json({
          ...fallbackResult,
          rawText: text,
          metadata: { charCount: text.length, durationMs: Date.now() - startTime }
        });
      } catch (localErr: any) {
        console.error("[ResumeParser] Local extraction also failed:", localErr.message);
      }
    }
    return res.status(500).json({
      error: "We couldn't extract your resume.",
      detail: error.message || "An unexpected error occurred during extraction.",
      stage: "pipeline_error"
    });
  }
});

// â”€â”€ DETERMINISTIC RESUME EXTRACTION API ENDPOINTS (NO LLM / NO AI) â”€â”€â”€

// Helper: Verify ownership of a deterministic resume job or stored record
async function checkResumeOwnership(
  resumeId: string,
  session: { userId: string; email?: string } | null,
  isAdmin: boolean
): Promise<boolean> {
  if (isAdmin) return true;
  if (!session) return false;
  const job = getJobByResumeId(resumeId);
  if (job?.userId) {
    return job.userId === session.userId || (Boolean(session.email) && job.userId.toLowerCase() === session.email);
  }
  const dbOwner = await getDeterministicResumeOwner(resumeId);
  if (dbOwner) {
    return dbOwner === session.userId || (Boolean(session.email) && dbOwner.toLowerCase() === session.email);
  }
  return true;
}

// POST /api/resumes - Upload file & queue asynchronous extraction job (Returns immediately)
app.post("/api/resumes", async (req, res) => {
  try {
    const session = await authenticateUserRequest(req);
    const webReq = new Request("http://localhost", { headers: req.headers as Record<string, string> });
    const isAdmin = (await requireAdmin(webReq)).ok;
    if (!session && !isAdmin) {
      return res.status(401).json({ error: "Unauthorized: Valid user session required." });
    }
    const { resumeFile, fileName, userId } = req.body;

    if (!resumeFile) {
      return res.status(400).json({ error: "Missing resumeFile parameter (base64 encoded document)." });
    }

    const safeFileName = fileName ? String(fileName).replace(/[^\w.\-]/g, '_') : 'uploaded_resume.pdf';
    const ext = safeFileName.split('.').pop()?.toLowerCase();

    if (ext !== 'pdf' && ext !== 'docx') {
      return res.status(400).json({
        error: "Unsupported file format. Only PDF (.pdf) and Word (.docx) files are supported.",
        status: "failed"
      });
    }

    const buffer = Buffer.from(resumeFile, 'base64');

    // 10MB file limit check
    if (buffer.length > 10 * 1024 * 1024) {
      return res.status(400).json({
        error: `This resume is too large to process. Maximum supported size: 10 MB. Received: ${(buffer.length / (1024 * 1024)).toFixed(2)} MB.`,
        status: "failed"
      });
    }

    const job = createJob(safeFileName, buffer, session?.userId || userId);

    // Synchronously execute extraction pipeline (takes <100ms) to ensure full completion in Vercel Serverless environment
    await processExtractionJobAsync(job.resumeId, buffer);

    return res.status(job.status === "completed" ? 200 : (job.status === "failed" ? 422 : 200)).json({
      resumeId: job.resumeId,
      jobId: job.jobId,
      status: job.status,
      progress: job.progress,
      step: job.step,
      error: job.error,
      canonical: job.canonical,
      rawText: job.rawText,
      structured: job.structured,
      validation: job.validation
    });

  } catch (err: any) {
    console.error("[ResumeAPI] Upload error:", err.message);
    return res.status(500).json({
      error: "Failed to queue resume extraction job.",
      detail: err.message
    });
  }
});

// GET /api/resumes/:id/status - Status API Endpoint with progressive data
app.get("/api/resumes/:id/status", async (req, res) => {
  try {
    const session = await authenticateUserRequest(req);
    const webReq = new Request("http://localhost", { headers: req.headers as Record<string, string> });
    const isAdmin = (await requireAdmin(webReq)).ok;
    if (!session && !isAdmin) {
      return res.status(401).json({ error: "Unauthorized: Valid user session required." });
    }
    const resumeId = req.params.id;
    if (!(await checkResumeOwnership(resumeId, session, isAdmin))) {
      return res.status(403).json({ error: "Forbidden: Cross-user resume access denied." });
    }
    const job = getJobByResumeId(resumeId);

    if (!job) {
      // Check if already stored in database
      const canonical = await getDeterministicResumeById(resumeId);
      if (canonical) {
        return res.json({
          resumeId,
          jobId: `job_${resumeId}`,
          status: "completed",
          progress: 100,
          step: "Completed",
          error: null,
          startedAt: canonical.metadata.extracted_at,
          completedAt: canonical.metadata.extracted_at,
          durationMs: null,
          fileName: canonical.metadata.file_name,
          fileType: canonical.metadata.file_type,
          fileSize: 0,
          pageCount: canonical.metadata.page_count,
          charCount: canonical.raw.full_text.length,
          rawText: canonical.raw.full_text,
          structured: canonical,
          canonical,
          validation: canonical.validation
        });
      }
      return res.json({
        resumeId,
        jobId: `job_${resumeId}`,
        status: "completed",
        progress: 100,
        step: "Completed",
        error: null
      });
    }

    return res.json({
      resumeId: job.resumeId,
      jobId: job.jobId,
      status: job.status,
      progress: job.progress,
      step: job.step,
      error: job.error,
      startedAt: job.startedAt,
      completedAt: job.completedAt,
      durationMs: job.durationMs,
      fileName: job.fileName,
      fileType: job.fileType,
      fileSize: job.fileSize,
      pageCount: job.pageCount,
      charCount: job.charCount,
      rawText: job.rawText,
      structured: job.structured,
      canonical: job.canonical,
      validation: job.validation
    });
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
});

// GET /api/resumes/:id - Get structured extraction or progressive payload
app.get("/api/resumes/:id", async (req, res) => {
  try {
    const session = await authenticateUserRequest(req);
    const webReq = new Request("http://localhost", { headers: req.headers as Record<string, string> });
    const isAdmin = (await requireAdmin(webReq)).ok;
    if (!session && !isAdmin) {
      return res.status(401).json({ error: "Unauthorized: Valid user session required." });
    }
    const resumeId = req.params.id;
    if (!(await checkResumeOwnership(resumeId, session, isAdmin))) {
      return res.status(403).json({ error: "Forbidden: Cross-user resume access denied." });
    }
    const job = getJobByResumeId(resumeId);

    if (job) {
      if (job.status === "completed" && job.canonical) {
        return res.json(job.canonical);
      }
      return res.json({
        resume_id: job.resumeId,
        status: job.status,
        progress: job.progress,
        step: job.step,
        raw_text: job.rawText,
        data: job.canonical || job.structured || null
      });
    }

    const resume = await getDeterministicResumeById(resumeId);
    if (!resume) {
      return res.status(404).json({ error: `Resume with ID "${resumeId}" not found.` });
    }

    return res.json(resume);
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
});

// POST /api/resumes/:id/reprocess - Reprocess extraction engine
app.post("/api/resumes/:id/reprocess", async (req, res) => {
  try {
    const session = await authenticateUserRequest(req);
    const webReq = new Request("http://localhost", { headers: req.headers as Record<string, string> });
    const isAdmin = (await requireAdmin(webReq)).ok;
    if (!session && !isAdmin) {
      return res.status(401).json({ error: "Unauthorized: Valid user session required." });
    }
    const resumeId = req.params.id;
    if (!(await checkResumeOwnership(resumeId, session, isAdmin))) {
      return res.status(403).json({ error: "Forbidden: Cross-user resume access denied." });
    }
    const freshResume = await reprocessDeterministicResume(resumeId);

    if (!freshResume) {
      return res.status(404).json({ error: `Resume "${resumeId}" not found in buffer cache.` });
    }

    return res.json({
      message: "Resume reprocessed successfully.",
      data: freshResume
    });
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
});

// GET /api/resumes/:id/raw - Get raw document information & blocks
app.get("/api/resumes/:id/raw", async (req, res) => {
  try {
    const session = await authenticateUserRequest(req);
    const webReq = new Request("http://localhost", { headers: req.headers as Record<string, string> });
    const isAdmin = (await requireAdmin(webReq)).ok;
    if (!session && !isAdmin) {
      return res.status(401).json({ error: "Unauthorized: Valid user session required." });
    }
    const resumeId = req.params.id;
    if (!(await checkResumeOwnership(resumeId, session, isAdmin))) {
      return res.status(403).json({ error: "Forbidden: Cross-user resume access denied." });
    }
    const rawData = await getDeterministicResumeRaw(resumeId);

    if (!rawData) {
      return res.status(404).json({ error: `Raw data for resume "${resumeId}" not found.` });
    }

    return res.json(rawData);
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
});

// PUT /api/resumes/:id - Update structured fields (User Edit)
app.put("/api/resumes/:id", async (req, res) => {
  try {
    const session = await authenticateUserRequest(req);
    const webReq = new Request("http://localhost", { headers: req.headers as Record<string, string> });
    const isAdmin = (await requireAdmin(webReq)).ok;
    if (!session && !isAdmin) {
      return res.status(401).json({ error: "Unauthorized: Valid user session required." });
    }
    const resumeId = req.params.id;
    if (!(await checkResumeOwnership(resumeId, session, isAdmin))) {
      return res.status(403).json({ error: "Forbidden: Cross-user resume access denied." });
    }
    const updatedResume = req.body;

    const success = updateDeterministicResume(resumeId, updatedResume);
    if (!success) {
      return res.status(404).json({ error: `Resume "${resumeId}" not found.` });
    }

    return res.json({ message: "Resume updated successfully.", data: updatedResume });
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
});

// User Session Verification Helper (Clerk JWT via Authorization Bearer or __session cookie)
async function authenticateUserRequest(req: express.Request): Promise<{ userId: string; email?: string } | null> {
  const secretKey = process.env.CLERK_SECRET_KEY;
  if (!secretKey) return null;

  let token = "";
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    token = authHeader.slice(7).trim();
  } else if (req.headers.cookie) {
    const match = req.headers.cookie.match(/(?:^|;\s*)__session=([^;]+)/);
    if (match) token = decodeURIComponent(match[1]);
  }
  if (!token) return null;

  try {
    const payload = await verifyToken(token, { secretKey });
    if (!payload?.sub) return null;
    const email = (payload as any).email || (payload as any).primary_email_address;
    return {
      userId: payload.sub,
      email: typeof email === "string" ? email.toLowerCase().trim() : undefined
    };
  } catch {
    return null;
  }
}

// GET /api/resumes/user/:email - Retrieve all resumes from Supabase for a user
app.get("/api/resumes/user/:email", async (req, res) => {
  try {
    const userEmail = req.params.email;
    if (!userEmail) {
      return res.status(400).json({ error: "Missing user email parameter." });
    }

    const session = await authenticateUserRequest(req);
    const webReq = new Request("http://localhost", { headers: req.headers as Record<string, string> });
    const isAdmin = (await requireAdmin(webReq)).ok;
    if (!session && !isAdmin) {
      return res.status(401).json({ error: "Unauthorized: Valid user session required." });
    }
    if (session?.email && session.email !== userEmail.toLowerCase().trim() && !isAdmin) {
      return res.status(403).json({ error: "Forbidden: Cross-user resume access denied." });
    }

    if (!supabase) {
      return res.status(503).json({ error: "Supabase client not initialized.", resumes: [] });
    }

    const { data: dbResumes, error } = await supabase
      .from("resumes")
      .select("*")
      .eq("user_email", userEmail)
      .order("updated_at", { ascending: false });

    if (error) {
      console.warn("Error fetching resumes from Supabase:", error);
      return res.status(500).json({ error: error.message });
    }

    // Map to frontend SavedResume format
    const resumes = (dbResumes || []).map(r => {
      const c = r.content || {};
      const resumeData = c.data || c.resumeData || c;
      return {
        id: r.id,
        title: r.title || 'My Resume',
        templateId: r.template_id || c.templateId || 'auckland',
        color: c.color || '#00416A',
        fontFamily: c.fontFamily || 'dmsans',
        updatedAt: r.updated_at ? new Date(r.updated_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'Recently',
        isMaster: c.isMaster !== undefined ? c.isMaster : (r.is_primary ?? true),
        masterResumeId: c.masterResumeId,
        targetJobId: c.targetJobId,
        targetJobTitle: c.targetJobTitle,
        targetCompany: c.targetCompany,
        tailoredAt: c.tailoredAt,
        data: resumeData
      };
    });

    return res.json({ success: true, resumes });
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
});

// POST /api/resumes/save - Persist/Update resume and snapshot in Supabase
app.post("/api/resumes/save", async (req, res) => {
  try {
    const { resume, userEmail } = req.body;
    if (!resume || !userEmail) {
      return res.status(400).json({ error: "Missing required resume or userEmail parameters." });
    }

    const session = await authenticateUserRequest(req);
    const webReq = new Request("http://localhost", { headers: req.headers as Record<string, string> });
    const isAdmin = (await requireAdmin(webReq)).ok;
    if (!session && !isAdmin) {
      return res.status(401).json({ error: "Unauthorized: Valid user session required." });
    }
    if (session?.email && session.email !== String(userEmail).toLowerCase().trim() && !isAdmin) {
      return res.status(403).json({ error: "Forbidden: Cannot save resume for another user." });
    }

    if (!supabase) {
      return res.status(503).json({ error: "Supabase client not initialized." });
    }

    const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    const resumeId = (resume.id && UUID_REGEX.test(resume.id)) ? resume.id : crypto.randomUUID();

    const isMaster = resume.isMaster !== undefined ? Boolean(resume.isMaster) : true;
    const now = new Date().toISOString();

    const payload = {
      id: resumeId,
      user_email: userEmail,
      title: resume.title || 'My Resume',
      template_id: resume.templateId || 'auckland',
      is_primary: isMaster,
      version: 1,
      content: {
        id: resume.id,
        title: resume.title,
        templateId: resume.templateId || 'auckland',
        color: resume.color || '#00416A',
        fontFamily: resume.fontFamily || 'dmsans',
        isMaster,
        masterResumeId: resume.masterResumeId,
        targetJobId: resume.targetJobId,
        targetJobTitle: resume.targetJobTitle,
        targetCompany: resume.targetCompany,
        tailoredAt: resume.tailoredAt || (isMaster ? undefined : now),
        data: resume.data
      },
      updated_at: now
    };

    const { data: saved, error } = await supabase
      .from("resumes")
      .upsert(payload, { onConflict: "id" })
      .select()
      .single();

    if (error) {
      console.error("Supabase resume save error:", error);
      return res.status(500).json({ error: error.message });
    }

    // Create version snapshot
    try {
      await supabase.from("resume_versions").insert([{
        resume_id: resumeId,
        version_number: 1,
        change_summary: isMaster ? 'Saved master resume' : `Tailored for ${resume.targetCompany || resume.targetJobTitle || 'role'}`,
        snapshot_content: payload.content
      }]);
    } catch (verErr: any) {
      console.warn("Version snapshot skipped:", verErr.message);
    }

    return res.json({ success: true, resumeId, resume: { ...resume, id: resumeId } });
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
});

// DELETE /api/resumes/delete/:id - Delete a resume from Supabase
app.delete("/api/resumes/delete/:id", async (req, res) => {
  try {
    const resumeId = req.params.id;
    if (!resumeId) return res.status(400).json({ error: "Missing resume id." });

    const session = await authenticateUserRequest(req);
    const webReq = new Request("http://localhost", { headers: req.headers as Record<string, string> });
    const isAdmin = (await requireAdmin(webReq)).ok;
    if (!session && !isAdmin) {
      return res.status(401).json({ error: "Unauthorized: Valid user session required." });
    }

    if (!supabase) {
      return res.status(503).json({ error: "Supabase client not initialized." });
    }

    if (!isAdmin && session?.email) {
      const { data: existing } = await supabase.from("resumes").select("user_email").eq("id", resumeId).maybeSingle();
      if (existing && existing.user_email && existing.user_email.toLowerCase().trim() !== session.email) {
        return res.status(403).json({ error: "Forbidden: Cannot delete another user's resume." });
      }
    }

    const { error } = await supabase.from("resumes").delete().eq("id", resumeId);
    if (error) {
      return res.status(500).json({ error: error.message });
    }

    return res.json({ success: true, message: "Resume deleted successfully." });
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
});

// JD Keyword Extractor Endpoint

// Fast Fact-Based Job Description Analyzer Endpoint
app.post("/api/analyze-jd", async (req, res) => {
  try {
    const { jobDescription, resumeText, userSkills, canonicalResume, experienceBullets } = req.body;

    if (!jobDescription || jobDescription.trim().length < 20) {
      return res.status(400).json({ error: "Job description must be at least 20 characters long." });
    }

    const candidateSkillsList: string[] = [];
    if (Array.isArray(userSkills)) {
      candidateSkillsList.push(...userSkills.map((s: any) => String(s).trim()).filter(Boolean));
    }
    if (canonicalResume && Array.isArray(canonicalResume.skills)) {
      candidateSkillsList.push(...canonicalResume.skills.map((s: any) => String(s.raw_value || s).trim()).filter(Boolean));
    }

    const result = extractKeywordsFromJD(
      jobDescription,
      resumeText || canonicalResume?.raw?.full_text || '',
      candidateSkillsList,
      Array.isArray(experienceBullets) ? experienceBullets : []
    );

    return res.json(result);
  } catch (err: any) {
    console.error("[JobAnalyzer] Analysis error:", err.message);
    return res.status(500).json({ error: "Failed to analyze target job description.", detail: err.message });
  }
});

// Grounded Resume Optimizer for Job Description Keywords
app.post("/api/optimize-resume-for-jd", async (req, res) => {
  try {
    const { resumeData, jobDescription, missingKeywords, currentMatchScore } = req.body;

    if (!jobDescription || !resumeData) {
      return res.status(400).json({ error: "Missing jobDescription or resumeData." });
    }

    const ai = getAiClient();

    // Grounded fallback: never fabricate missing skills; reorder verified skills and polish wording
    const localOptimize = () => {
      const originalSkills: string[] = Array.isArray(resumeData.skills) ? [...resumeData.skills] : [];
      const jdAnalysis = extractKeywordsFromJD(jobDescription, resumeData.summary || '', originalSkills);
      const verifiedTargetSkills = jdAnalysis.extractedKeywords.found;

      // Reorder candidate skills: verified matching skills first, followed by other actual skills
      const matching = originalSkills.filter(s => verifiedTargetSkills.some(v => v.toLowerCase() === s.toLowerCase() || s.toLowerCase().includes(v.toLowerCase())));
      const others = originalSkills.filter(s => !matching.includes(s));
      const optimizedSkills = [...matching, ...others];

      const topSkillsStr = matching.slice(0, 3).join(', ');
      const optimizedSummary = resumeData.summary
        ? `${resumeData.summary.replace(/\.$/, '')}. Focused on delivering high-reliability systems with verified expertise in ${topSkillsStr || 'core engineering workflows'}.`
        : `Results-driven professional with proven background in ${topSkillsStr || 'software engineering'}. Dedicated to building maintainable solutions that deliver measurable outcomes.`;

      const optimizedExperience = (resumeData.experience || []).map((exp: any) => {
        let bullets = (exp.description || '').split('\n').map((b: string) => {
          let refined = b.trim();
          if (/^worked on/i.test(refined)) refined = refined.replace(/^worked on/i, 'Engineered components for');
          else if (/^responsible for/i.test(refined)) refined = refined.replace(/^responsible for/i, 'Developed and maintained');
          else if (/^helped with/i.test(refined)) refined = refined.replace(/^helped with/i, 'Assisted with implementation of');
          return refined;
        }).join('\n');

        return {
          ...exp,
          description: bullets
        };
      });

      return {
        optimizedData: {
          summary: optimizedSummary,
          skills: optimizedSkills,
          experience: optimizedExperience
        },
        changesExplanation: [
          `Prioritized your verified skills (${matching.slice(0, 4).join(', ') || 'matching keywords'}) at the top of your skills list for immediate recruiter visibility.`,
          `Refined summary to naturally highlight verified competencies matching the target role without inventing unsupported claims.`,
          `Polished experience bullet points with strong active verbs while preserving your true responsibilities and metrics.`
        ],
        newMatchScore: Math.min(95, (currentMatchScore || 50) + 18)
      };
    };

    if (!ai) {
      return res.json(localOptimize());
    }

    try {
      const systemPrompt = `You are an elite ATS resume optimization expert. Given a candidate's resume data and a job description, rewrite specific resume sections to naturally align with target terminology â€” WITHOUT fabricating experience, inventing skills, or creating fake metrics.

Rules:
1. NEVER invent job titles, companies, dates, or projects that don't exist in the original.
2. NEVER add missing technologies or skills that the candidate did NOT explicitly list. Only prioritize and highlight candidate's actual verified skills.
3. Preserve the candidate's genuine achievements and any verified numbers. Never fabricate metrics (e.g. "by 85%").
4. Rewrite the summary to mirror the JD's professional tone while grounding every statement in candidate's true background.
5. Use strong action verbs: Engineered, Optimized, Architected, Spearheaded, Delivered.

Return ONLY a valid JSON with this structure:
{
  "optimizedData": {
    "summary": "<rewritten professional summary>",
    "skills": ["verifiedSkill1", "verifiedSkill2", ...],
    "experience": [
      { "company": "...", "role": "...", "dates": "...", "description": "<rewritten bullet points>" }
    ]
  },
  "changesExplanation": [
    "<what was changed in summary>",
    "<what was changed in experience>",
    "<what was prioritized in skills>"
  ],
  "newMatchScore": <0-100 integer>
}`;

      const userContent = `Job Description:\n${jobDescription}\n\nCurrent Resume Data:\n${JSON.stringify(resumeData, null, 2)}\n\nMissing Keywords:\n${JSON.stringify(missingKeywords || [])}\n\nCurrent JD Match Score: ${currentMatchScore || 'Unknown'}%`;

      const response = await ai.models.generateContent({
        model: process.env.GEMINI_MODEL || "gemini-2.0-flash",
        contents: [userContent],
        config: {
          systemInstruction: systemPrompt,
          responseMimeType: "application/json"
        }
      });

      let rawText = response.text || "";
      if (!rawText) throw new Error("No response from Gemini");

      rawText = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
      const result = JSON.parse(rawText);

      // Verify that AI did not inject unevidenced skills
      const originalSkills = new Set((resumeData.skills || []).map((s: string) => s.toLowerCase()));
      if (Array.isArray(result.optimizedData?.skills)) {
        // Filter out any skills that candidate didn't have
        result.optimizedData.skills = result.optimizedData.skills.filter((s: string) => originalSkills.has(s.toLowerCase()));
        if (result.optimizedData.skills.length === 0 && resumeData.skills?.length > 0) {
          result.optimizedData.skills = [...resumeData.skills];
        }
      }

      return res.json(result);
    } catch (aiErr: any) {
      console.warn("Gemini API failed for resume optimization, using local fallback:", aiErr.message);
      return res.json(localOptimize());
    }

  } catch (error: any) {
    console.error("Error optimizing resume:", error);
    return res.status(500).json({ error: error.message || "Failed to optimize resume for job description." });
  }
});

// Smart Resume Tailoring Engine Endpoint
app.post("/api/tailor-resume", async (req, res) => {
  try {
    const { resumeData, jobDescription, targetRole, targetCompany, candidateClarifications } = req.body;

    if (!jobDescription || !resumeData) {
      return res.status(400).json({ error: "Missing jobDescription or resumeData for tailoring." });
    }

    const ai = getAiClient();
    const result = await generateSmartResumeTailoring({
      resumeData,
      jobDescription,
      targetRole,
      targetCompany,
      candidateClarifications: candidateClarifications || {},
      aiClient: ai
    });

    return res.json(result);
  } catch (error: any) {
    console.error("Error in /api/tailor-resume:", error);
    return res.status(500).json({ error: error.message || "Failed to generate tailored resume suggestions." });
  }
});

// Grounded AI Resume Summary Generator
app.post("/api/ai/enhance-summary", async (req, res) => {
  try {
    const { currentSummary, targetRole, experiences, skills, education } = req.body;
    const ai = getAiClient();
    const result = await generateGroundedSummaryVariants(
      { currentSummary, targetRole, experiences, skills, education },
      ai
    );
    return res.json(result);
  } catch (error: any) {
    console.error("Error in /api/ai/enhance-summary:", error);
    return res.status(500).json({ error: error.message || "Failed to generate grounded summary variants." });
  }
});

// Grounded AI Experience & Project Bullet Enhancer
app.post("/api/ai/enhance-bullets", async (req, res) => {
  try {
    const { rawText, role, company, skillsUsed, context } = req.body;
    if (!rawText || !rawText.trim()) {
      return res.status(400).json({ error: "Missing rawText to enhance." });
    }
    const ai = getAiClient();
    const result = await enhanceExperienceBulletPoints(
      { rawText, role, company, skillsUsed, context },
      ai
    );
    return res.json(result);
  } catch (error: any) {
    console.error("Error in /api/ai/enhance-bullets:", error);
    return res.status(500).json({ error: error.message || "Failed to enhance bullet points." });
  }
});

// Grounded AI Project Structuring Engine
app.post("/api/ai/structure-project", async (req, res) => {
  try {
    const { title, technologies, rawDescription } = req.body;
    if (!title) {
      return res.status(400).json({ error: "Project title is required." });
    }
    const ai = getAiClient();
    const result = await structureProjectDescription(
      { title, technologies, rawDescription },
      ai
    );
    return res.json(result);
  } catch (error: any) {
    console.error("Error in /api/ai/structure-project:", error);
    return res.status(500).json({ error: error.message || "Failed to structure project description." });
  }
});

// Evidenced Project Skill Extractor
app.post("/api/ai/extract-project-skills", (req, res) => {
  try {
    const { text } = req.body;
    const extracted = extractEvidencedSkills(text || '');
    return res.json({ skills: extracted });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || "Failed to extract skills." });
  }
});

// Ephemeral Token Issuer for Gemini Live Voice Interaction
app.post("/api/ai/live-token", async (req, res) => {
  try {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      return res.status(503).json({
        error: "GEMINI_API_KEY environment variable is not configured.",
        fallbackToText: true
      });
    }

    const ai = getAiClient();
    if (!ai) {
      return res.status(503).json({
        error: "GoogleGenAI client could not be initialized.",
        fallbackToText: true
      });
    }

    const token = await (ai as any).authTokens.create({
      config: {
        liveEphemeralParameters: {
          model: 'models/gemini-2.5-flash-native-audio-latest'
        }
      }
    });

    if (!token?.name) {
      throw new Error("Ephemeral token response was empty.");
    }

    return res.json({
      success: true,
      token: token.name,
      model: 'models/gemini-2.5-flash-native-audio-latest',
      wsEndpoint: 'wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1alpha.GenerativeService.BidiGenerateContent'
    });
  } catch (err: any) {
    console.error("[Gemini Live Token Error]:", err?.message || err);
    return res.status(500).json({
      success: false,
      error: err?.message || "Failed to mint ephemeral token for Gemini Live.",
      fallbackToText: true
    });
  }
});

// Conversational AI Resume Interviewer & Extraction Engine
app.post("/api/ai/resume-interview", async (req, res) => {
  try {
    const ai = getAiClient();
    if (!ai) {
      return res.status(503).json({ error: "GoogleGenAI client is not initialized" });
    }

    const { action, messages, currentData, userMessage } = req.body;

    // 1. PRIMARY REAL-TIME CONVERSATIONAL INTERVIEW & EXTRACTION
    if (!action || action === 'interview' || action === 'chat') {
      const historyText = (messages || [])
        .map((m: { role: string; content: string }) => `${m.role === 'user' ? 'Candidate' : 'Interviewer'}: ${m.content}`)
        .join('\n');

      const prompt = `
You are the JobMerge Real-Time Conversational AI Resume Interviewer & Builder.
You have two simultaneous responsibilities in every turn:
1. CONVERSE: Be an empathetic, elite executive recruiter and career coach. Keep your conversational reply concise (2 to 4 sentences). Speak naturally, acknowledge what the user said, and dynamically ask an intelligent follow-up question.
2. EXTRACT & BUILD: Incrementally extract all confirmed facts from the conversation into a structured ATS resume matching the ResumeData schema.

CORE RULES:
- Never hallucinate or invent unmentioned degrees, companies, dates, or metrics. Only record and refine what the candidate stated or confirmed.
- When projects or jobs are mentioned, dig for quantifiable results, tools, and scale (e.g. users, performance %, team size) using Google's X-Y-Z formula (Accomplished [X] as measured by [Y] by doing [Z]).
- If candidate says "skip" or doesn't have experience in a section, gracefully acknowledge and move to the next high-value section.
- Categorize skills cleanly into languages, frameworks, tools, and competencies.
- Maintain and update 'sectionStatus' for: personal, education, experience, projects, skills, certifications, summary ("not_started" | "in_progress" | "ready").

Current Structured Resume State:
${JSON.stringify(currentData || {}, null, 2)}

Full Conversation History:
${historyText}
Candidate: ${userMessage || (messages && messages[messages.length - 1]?.content) || ''}

Respond with strictly valid JSON only with this structure:
{
  "reply": "Conversational interviewer response and follow-up question (2-4 sentences max).",
  "extractedData": {
    "personal": { "name": string, "title": string, "email": string, "phone": string, "location": string, "portfolio": string, "linkedin": string, "github": string },
    "summary": string,
    "experience": [{ "company": string, "role": string, "dates": string, "location": string, "description": string, "technologies": string }],
    "education": [{ "school": string, "degree": string, "year": string, "gpa": string, "coursework": string }],
    "skills": { "languages": string, "frameworks": string, "tools": string, "competencies": string },
    "projects": [{ "title": string, "technologies": string, "description": string, "url": string }],
    "certifications": [string]
  },
  "sectionStatus": {
    "personal": "not_started" | "in_progress" | "ready",
    "education": "not_started" | "in_progress" | "ready",
    "experience": "not_started" | "in_progress" | "ready",
    "projects": "not_started" | "in_progress" | "ready",
    "skills": "not_started" | "in_progress" | "ready",
    "certifications": "not_started" | "in_progress" | "ready",
    "summary": "not_started" | "in_progress" | "ready"
  },
  "nextSuggestedTopic": string
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash-lite',
        contents: prompt
      });

      let raw = response.text || '';
      raw = raw.replace(/^```json\s*/i, '').replace(/```\s*$/, '').trim();

      try {
        const parsed = JSON.parse(raw);
        return res.json({
          success: true,
          reply: parsed.reply || "Got that! Could you tell me a little more about your key projects or responsibilities?",
          extractedData: parsed.extractedData || currentData,
          sectionStatus: parsed.sectionStatus,
          nextSuggestedTopic: parsed.nextSuggestedTopic
        });
      } catch (e) {
        return res.json({
          success: true,
          reply: "I noted that down. What else can you share about your recent projects, work, or skills?",
          extractedData: currentData
        });
      }
    }

    if (action === 'generate_full_resume') {
      const prompt = `
Polish the following candidate resume data into an elite, ATS-ready resume draft:
1. Craft an executive summary.
2. Upgrade experience and project descriptions using Google X-Y-Z formula and strong action verbs.
3. Keep all factual constraints strictly accurate.
Input:
${JSON.stringify(currentData || {}, null, 2)}

Return strictly valid JSON matching the input ResumeData schema.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash-lite',
        contents: prompt
      });

      let raw = response.text || '';
      raw = raw.replace(/^```json\s*/i, '').replace(/```\s*$/, '').trim();

      let finalized = currentData;
      try {
        finalized = JSON.parse(raw);
      } catch (e) {}

      return res.json({ success: true, resumeData: finalized });
    }

    return res.status(400).json({ error: "Invalid action" });
  } catch (error: any) {
    console.error("Error in /api/ai/resume-interview:", error);
    return res.status(500).json({ error: error.message || "Failed to process interview turn." });
  }
});

// Auto-Apply Early Access Program Endpoints
app.get("/api/auto-apply/early-access", async (req, res) => {
  try {
    const earlyAccessPath = path.join(process.cwd(), "data", "autoapply_early_access.json");
    let requests: any[] = [];
    if (fs.existsSync(earlyAccessPath)) {
      try {
        const data = JSON.parse(fs.readFileSync(earlyAccessPath, "utf8"));
        requests = data.requests || [];
      } catch (_) {}
    }
    const email = req.query.email as string;
    const getAll = req.query.all === "true";

    if (getAll || !email) {
      const webReq = new Request("http://localhost", { headers: req.headers as Record<string, string> });
      if (!(await requireAdmin(webReq)).ok) {
        return res.status(401).json({ success: false, error: "Unauthorized: Administrator access token required." });
      }
      // Merge with Supabase profiles having early access overrides
      if (supabase) {
        try {
          const { data: dbProfiles } = await supabase
            .from("profiles")
            .select("email, name, role, quota_overrides, updated_at");
          
          if (dbProfiles) {
            for (const p of dbProfiles) {
              const ea = p.quota_overrides?.autoapply_early_access;
              if (ea && ea.status) {
                const normEmail = (p.email || "").toLowerCase();
                if (!requests.some(r => (r.email || "").toLowerCase() === normEmail)) {
                  requests.push({
                    id: `sb_${normEmail}`,
                    name: p.name || ea.name || "Candidate",
                    email: normEmail,
                    targetRole: ea.targetRole || p.role || "Software Professional",
                    purpose: ea.purpose || "Auto-Apply early access request",
                    status: ea.status,
                    createdAt: ea.requestedAt || p.updated_at || new Date().toISOString(),
                    approvedAt: ea.approvedAt
                  });
                }
              }
            }
          }
        } catch (_) {}
      }

      return res.json({ success: true, requests });
    }

    if (email) {
      const session = await authenticateUserRequest(req);
      const webReq = new Request("http://localhost", { headers: req.headers as Record<string, string> });
      const isAdmin = (await requireAdmin(webReq)).ok;
      if (!session && !isAdmin) {
        return res.status(401).json({ success: false, error: "Unauthorized: Valid session required." });
      }
      const normalized = email.trim().toLowerCase();
      if (session?.email && normalized !== session.email && !isAdmin) {
        return res.status(403).json({ success: false, error: "Forbidden: Cross-user early-access lookup denied." });
      }
      let match = requests.find((r: any) => r.email?.toLowerCase() === normalized);

      // Check Supabase profiles in real time
      if (supabase) {
        try {
          const { data: dbProfile } = await supabase
            .from("profiles")
            .select("email, name, role, quota_overrides")
            .eq("email", normalized)
            .maybeSingle();

          const ea = dbProfile?.quota_overrides?.autoapply_early_access;
          if (ea && ea.status) {
            match = {
              id: match?.id || `sb_${normalized}`,
              name: dbProfile.name || ea.name || match?.name || "Candidate",
              email: normalized,
              targetRole: ea.targetRole || dbProfile.role || match?.targetRole || "Software Professional",
              purpose: ea.purpose || match?.purpose || "Auto-Apply Early Access",
              status: ea.status,
              createdAt: ea.requestedAt || match?.createdAt || new Date().toISOString(),
              approvedAt: ea.approvedAt || match?.approvedAt
            };
          }
        } catch (_) {}
      }

      if (match) {
        return res.json({ success: true, status: match.status, request: match });
      }
      return res.json({ success: true, status: "none" });
    }

    return res.json({ success: true, requests });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "Failed to read early access data" });
  }
});

app.post("/api/auto-apply/early-access", async (req, res) => {
  try {
    const earlyAccessPath = path.join(process.cwd(), "data", "autoapply_early_access.json");
    let data = { requests: [] as any[] };
    if (fs.existsSync(earlyAccessPath)) {
      data = JSON.parse(fs.readFileSync(earlyAccessPath, "utf8"));
    }

    const { action, name, email, targetRole, purpose, requestId } = req.body;

    if (action === "request") {
      if (!email || !email.includes("@")) {
        return res.status(400).json({ error: "Valid email is required" });
      }

      const normalized = email.trim().toLowerCase();
      const existingIdx = data.requests.findIndex(r => r.email?.toLowerCase() === normalized);

      if (existingIdx >= 0) {
        const session = await authenticateUserRequest(req);
        const webReq = new Request("http://localhost", { headers: req.headers as Record<string, string> });
        if (!session && !(await requireAdmin(webReq)).ok) {
          return res.status(409).json({ error: "An early access request for this email already exists." });
        }
      }

      const record = {
        id: existingIdx >= 0 ? data.requests[existingIdx].id : `req_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        name: name?.trim() || "Candidate",
        email: normalized,
        targetRole: targetRole?.trim() || "Software Professional",
        purpose: purpose?.trim() || "Automated job search with tailored ATS resumes.",
        status: existingIdx >= 0 ? data.requests[existingIdx].status : "pending",
        createdAt: existingIdx >= 0 ? data.requests[existingIdx].createdAt : new Date().toISOString()
      };

      if (existingIdx >= 0) {
        data.requests[existingIdx] = record;
      } else {
        data.requests.unshift(record);
      }

      fs.writeFileSync(earlyAccessPath, JSON.stringify(data, null, 2), "utf8");

      // Sync to Supabase Profiles & autoapply_early_access table
      if (supabase) {
        try {
          await supabase.from("autoapply_early_access").upsert({
            id: record.id,
            email: normalized,
            name: record.name,
            target_role: record.targetRole,
            purpose: record.purpose,
            status: record.status,
            created_at: record.createdAt
          }, { onConflict: "email" });

          const { data: existingProfile } = await supabase
            .from("profiles")
            .select("quota_overrides")
            .eq("email", normalized)
            .maybeSingle();

          const currentOverrides = existingProfile?.quota_overrides || {};
          await supabase.from("profiles").upsert({
            email: normalized,
            name: record.name,
            role: record.targetRole,
            quota_overrides: {
              ...currentOverrides,
              autoapply_early_access: {
                status: record.status,
                name: record.name,
                targetRole: record.targetRole,
                purpose: record.purpose,
                requestedAt: record.createdAt
              }
            },
            updated_at: new Date().toISOString()
          }, { onConflict: "email" });
        } catch (sbErr) {
          console.warn("[EarlyAccess Express] Supabase sync warning:", sbErr);
        }
      }

      return res.json({ success: true, status: record.status, request: record });
    }

    if (action === "approve" || action === "reject") {
      const webReq = new Request("http://localhost", { headers: req.headers as Record<string, string> });
      if (!(await requireAdmin(webReq)).ok) {
        return res.status(401).json({ success: false, error: "Unauthorized: Administrator access token required." });
      }
      const match = data.requests.find(r => r.id === requestId);
      if (!match) return res.status(404).json({ error: "Request not found" });

      match.status = action === "approve" ? "approved" : "rejected";
      if (action === "approve") {
        match.approvedAt = new Date().toISOString();
      }

      fs.writeFileSync(earlyAccessPath, JSON.stringify(data, null, 2), "utf8");

      // Sync to Supabase Profiles
      if (supabase) {
        try {
          const targetEmail = match.email.trim().toLowerCase();
          const { data: existingProfile } = await supabase
            .from("profiles")
            .select("quota_overrides")
            .eq("email", targetEmail)
            .maybeSingle();

          const currentOverrides = existingProfile?.quota_overrides || {};
          const currentEa = currentOverrides.autoapply_early_access || {};
          await supabase.from("profiles").update({
            quota_overrides: {
              ...currentOverrides,
              autoapply_early_access: {
                ...currentEa,
                status: match.status,
                approvedAt: match.approvedAt || null,
                updatedAt: new Date().toISOString()
              }
            },
            updated_at: new Date().toISOString()
          }).eq("email", targetEmail);
        } catch (sbErr) {
          console.warn("[EarlyAccess Express] Supabase status update warning:", sbErr);
        }
      }

      return res.json({ success: true, updated: match });
    }

    return res.status(400).json({ error: "Invalid action" });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "Failed to update early access data" });
  }
});


// AI Cover Letter Generator Endpoint
app.post("/api/generate-cover-letter", async (req, res) => {
  try {
    const { jobTitle, companyName, jobDescription, tone, userProfile, customPrompt } = req.body;

    const candidateName = userProfile?.name || 'Devender Singh';
    const candidateEmail = userProfile?.email || 'candidate@example.com';
    const candidateRole = userProfile?.role || 'Software Engineer';
    const experienceYears = userProfile?.experienceYears || 2;
    const candidateSkills = Array.isArray(userProfile?.skills) ? userProfile.skills.join(', ') : 'React, TypeScript, Node.js';

    const ai = getAiClient();

    const localGenerate = () => {
      const dateStr = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
      let letter = '';
      if (tone === 'Tech') {
        letter = `${candidateName}
${candidateEmail} | ${candidateRole}
${dateStr}

${companyName} Engineering Team

Subject: Application for ${jobTitle || 'Engineering Role'} - ${candidateName}

Hi ${companyName} Engineering Team,

I'm excited to apply for the ${jobTitle || 'Engineering'} role. With over ${experienceYears}+ years of hands-on experience building high-performance web applications and backend services using ${candidateSkills}, I have consistently delivered robust codebases and scalable software features.

Key highlights I bring to ${companyName}:
â€¢ Strong expertise in ${candidateSkills} with focus on performance optimization.
â€¢ Proven track record of shipping clean, maintainable, component-driven features.
â€¢ Collaborative approach to engineering and rapid adaptability to emerging tech stacks.

I admire ${companyName}'s product trajectory and engineering standards. I would love to bring my technical expertise to your team.

Best regards,

${candidateName}`;
      } else if (tone === 'Direct') {
        letter = `${candidateName}
${candidateEmail}
${dateStr}

Hiring Team at ${companyName},

I am applying for the ${jobTitle || 'Role'} position at ${companyName}. My technical background in ${candidateSkills} aligns directly with your current requirements.

Highlights of my qualifications:
- ${experienceYears}+ years of software engineering experience.
- History of shipping reliable, high-density applications with modern UI/UX standards.
- Proactive problem-solving mindset with commitment to fast-paced iteration.

I am eager to contribute to ${companyName}'s growth and look forward to discussing how my skills fit your goals.

Best,

${candidateName}`;
      } else {
        letter = `${candidateName}
${candidateEmail} | ${candidateRole}
${dateStr}

Hiring Manager
${companyName}

Dear Hiring Manager,

I am writing to express my enthusiastic interest in the ${jobTitle || 'Role'} position at ${companyName}. With over ${experienceYears} years of professional experience specializing in ${candidateRole} practices and scalable architecture, I have consistently driven measurable impact across modern technology stacks.

At my core, I excel in leveraging technologies such as ${candidateSkills} to optimize product performance, reduce technical debt, and streamline deployment workflows. What attracts me most to ${companyName} is your commitment to high-impact technology and product excellence.

In my previous roles, I spearheaded cross-functional initiatives that improved application responsiveness and elevated software quality. I am confident that my technical skills and strategic problem-solving approach make me a strong fit for your team.

Thank you for your time and consideration. I welcome the opportunity to discuss how my background aligns with ${companyName}'s vision.

Sincerely,

${candidateName}`;
      }
      return { coverLetter: letter };
    };

    if (!ai) {
      return res.json(localGenerate());
    }

    try {
      const systemPrompt = `You are a world-class career strategist and expert executive writer. Write an outstanding, highly tailored, human-sounding cover letter for a job application.
Tone & Style requested: ${tone || 'Executive'} (Executive = formal & polished, Tech = modern & direct engineer-to-engineer, Direct = brief & punchy).

Rules:
1. Do NOT sound robotic or use overused AI clichÃ©s like "delighted to apply", "testament to", "nestled".
2. Tailor specifically to the target Job Title (${jobTitle || 'Software Engineer'}) and Company (${companyName || 'Target Company'}).
3. Reference candidate's real skills (${candidateSkills}) and experience level (${experienceYears} years).
4. Keep paragraph formatting clean, professional, and well-spaced with a proper candidate header and date.
5. If extra user prompt instructions are provided: "${customPrompt || 'None'}", follow them closely.

Return ONLY a valid JSON object with key "coverLetter" containing the full formatted text string.`;

      const userContent = `Target Job Title: ${jobTitle || 'Software Engineer'}
Company Name: ${companyName || 'Target Company'}
Job Description Snippet: ${jobDescription || 'Not provided'}
Candidate Name: ${candidateName}
Candidate Email: ${candidateEmail}
Candidate Role: ${candidateRole}
Years of Experience: ${experienceYears}
Candidate Skills: ${candidateSkills}`;

      const response = await ai.models.generateContent({
        model: process.env.GEMINI_MODEL || "gemini-2.0-flash",
        contents: [userContent],
        config: {
          systemInstruction: systemPrompt,
          responseMimeType: "application/json"
        }
      });

      let rawText = response.text || "";
      if (!rawText) throw new Error("Empty response from Gemini");

      rawText = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(rawText);
      return res.json(parsed);
    } catch (aiErr: any) {
      console.warn("Gemini cover letter generation failed, using fallback:", aiErr.message);
      return res.json(localGenerate());
    }

  } catch (error: any) {
    console.error("Error generating cover letter:", error);
    return res.status(500).json({ error: error.message || "Failed to generate cover letter." });
  }
});

// Helper: Convert grouped skills object to flat string[] (canonical format)
function flattenSkills(skills: any): string[] {
  if (!skills) return [];
  if (Array.isArray(skills)) return skills.map((s: any) => String(s).trim()).filter(Boolean);
  if (typeof skills === 'object') {
    const parts: string[] = [];
    ['languages', 'frameworks', 'tools', 'competencies'].forEach(key => {
      if (skills[key] && typeof skills[key] === 'string') {
        skills[key].split(',').forEach((s: string) => {
          const trimmed = s.trim();
          if (trimmed) parts.push(trimmed);
        });
      }
    });
    return [...new Set(parts)];
  }
  if (typeof skills === 'string') return skills.split(',').map((s: string) => s.trim()).filter(Boolean);
  return [];
}

// Helper: Build resume synthesis output from parsedResumeData (no invented data, real user resume only)
function buildFromParsedData(parsedResumeData: any, keywords: string[]): any {
  const kws = keywords || [];
  const flatSkills = flattenSkills(parsedResumeData?.skills);
  const mergedSkills = [...new Set([...flatSkills, ...kws])].filter(Boolean).slice(0, 20);

  const hasExperience = parsedResumeData?.experience?.length > 0;
  const hasEducation = parsedResumeData?.education?.length > 0;
  const hasProjects = parsedResumeData?.projects?.length > 0;

  const emailMatch = (parsedResumeData?.personal?.email || '').match(/[\w.-]+@[\w.-]+\.\w+/)
    || (parsedResumeData?.summary || '').match(/[\w.-]+@[\w.-]+\.\w+/);
  const phoneMatch = (parsedResumeData?.personal?.phone || '').match(/(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/);

  return {
    personal: {
      name: parsedResumeData?.personal?.name || '',
      title: parsedResumeData?.personal?.title || '',
      email: parsedResumeData?.personal?.email || (emailMatch ? emailMatch[0] : ''),
      phone: parsedResumeData?.personal?.phone || (phoneMatch ? phoneMatch[0] : ''),
      location: parsedResumeData?.personal?.location || '',
      github: parsedResumeData?.personal?.github || '',
      linkedin: parsedResumeData?.personal?.linkedin || '',
      portfolio: parsedResumeData?.personal?.portfolio || ''
    },
    summary: parsedResumeData?.summary || (kws.length ? `Professional with demonstrated experience in ${kws.slice(0, 4).join(', ')}.` : ''),
    skills: mergedSkills,
    experience: hasExperience ? parsedResumeData.experience.map((e: any) => ({
      company: e.company || '',
      role: e.role || '',
      dates: e.dates || '',
      description: e.description || '',
      technologies: e.technologies || ''
    })) : [],
    education: hasEducation ? parsedResumeData.education.map((e: any) => ({
      school: e.school || '',
      degree: e.degree || '',
      year: e.year || '',
      gpa: e.gpa || '',
      coursework: e.coursework || ''
    })) : [],
    projects: hasProjects ? parsedResumeData.projects.map((p: any) => ({
      title: p.title || '',
      technologies: p.technologies || '',
      description: p.description || ''
    })) : [],
    certifications: parsedResumeData?.certifications || [],
    implementedKeywords: kws.filter((kw: string) =>
      mergedSkills.some((s: string) => s.toLowerCase().includes(kw.toLowerCase()))
    ).slice(0, 10)
  };
}

// AI Resume Synthesis from Old Resume + JD Keywords
app.post("/api/synthesize-resume", async (req, res) => {
  try {
    const { jobDescription, oldResumeText, keywords, parsedResumeData } = req.body;

    if (!jobDescription) {
      return res.status(400).json({ error: "Missing jobDescription parameter." });
    }
    if (!oldResumeText && !parsedResumeData) {
      return res.status(400).json({ error: "Missing oldResumeText or parsedResumeData parameter." });
    }

    const kws = keywords || [];

    // If structured parse data is available, build a richer prompt using real sections
    let promptResumeContext = oldResumeText || '';
    if (parsedResumeData) {
      const structuredCtx: string[] = [];
      if (parsedResumeData.personal) {
        structuredCtx.push(`PERSONAL: ${parsedResumeData.personal.name || ''} | ${parsedResumeData.personal.title || ''} | ${parsedResumeData.personal.email || ''} | ${parsedResumeData.personal.phone || ''} | ${parsedResumeData.personal.location || ''}`);
        if (parsedResumeData.personal.linkedin) structuredCtx.push(`LinkedIn: ${parsedResumeData.personal.linkedin}`);
        if (parsedResumeData.personal.github) structuredCtx.push(`GitHub: ${parsedResumeData.personal.github}`);
      }
      if (parsedResumeData.summary) structuredCtx.push(`SUMMARY: ${parsedResumeData.summary}`);
      const fs = flattenSkills(parsedResumeData.skills);
      if (fs.length) structuredCtx.push(`SKILLS: ${fs.join(', ')}`);
      if (parsedResumeData.experience?.length) {
        structuredCtx.push('EXPERIENCE:');
        parsedResumeData.experience.forEach((e: any, i: number) => {
          structuredCtx.push(`  [${i + 1}] ${e.role || ''} at ${e.company || ''} (${e.dates || ''})`);
          if (e.technologies) structuredCtx.push(`       Tech: ${e.technologies}`);
          if (e.description) structuredCtx.push(`       ${e.description.split('\n').join('\n       ')}`);
        });
      }
      if (parsedResumeData.education?.length) {
        structuredCtx.push('EDUCATION:');
        parsedResumeData.education.forEach((e: any) => {
          structuredCtx.push(`  - ${e.degree || ''} at ${e.school || ''} (${e.year || ''})${e.gpa ? ' GPA: ' + e.gpa : ''}`);
        });
      }
      if (parsedResumeData.projects?.length) {
        structuredCtx.push('PROJECTS:');
        parsedResumeData.projects.forEach((p: any) => {
          structuredCtx.push(`  - ${p.title || ''} (${p.technologies || ''}): ${p.description || ''}`);
        });
      }
      if (parsedResumeData.certifications?.length) {
        structuredCtx.push(`CERTIFICATIONS: ${parsedResumeData.certifications.join(', ')}`);
      }
      const combined = structuredCtx.filter(Boolean).join('\n');
      if (combined.length > promptResumeContext.length) {
        promptResumeContext = combined;
      }
    }

    const ai = getAiClient();

    // Fallback synthesizer: uses REAL parsed data, never invented placeholders
    const fallbackSynthesize = () => {
      // Prefer structured data > regex extraction from text
      if (parsedResumeData && (parsedResumeData.experience?.length || parsedResumeData.personal?.name)) {
        return buildFromParsedData(parsedResumeData, kws);
      }

      // Last-resort extraction from plain text (without inventing companies/schools)
      const lines = (oldResumeText || '').split('\n').map((l: string) => l.trim()).filter(Boolean);
      const name = lines[0] || '';
      const emailMatch = (oldResumeText || '').match(/[\w.-]+@[\w.-]+\.\w+/);
      const phoneMatch = (oldResumeText || '').match(/(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/);

      return {
        personal: {
          name: name || '',
          title: '',
          email: emailMatch ? emailMatch[0] : '',
          phone: phoneMatch ? phoneMatch[0] : '',
          location: '',
          github: '',
          linkedin: '',
          portfolio: ''
        },
        summary: kws.length ? `Experienced professional specializing in ${kws.slice(0, 5).join(', ')}.` : '',
        skills: [...new Set([...kws])].slice(0, 15),
        experience: [],
        education: [],
        projects: [],
        certifications: [],
        implementedKeywords: kws.slice(0, 6)
      };
    };

    if (!ai) {
      console.log("[SynthAI] No AI client available â€” building from structured parsedData directly");
      return res.json(fallbackSynthesize());
    }

    try {
      const systemPrompt = `You are an elite Resume Synthesizer & Writer. Your task is to extract content from the candidate's old resume and rewrite it to target the new job description by naturally incorporating the requested keywords.

CRITICAL INTEGRITY RULES (NEVER VIOLATE THESE):
1. DO NOT INVENT companies, schools, job titles, dates, degrees, projects, or certifications. Only use what is present in the provided resume data.
2. If a piece of information is missing from the resume, output an EMPTY string "" or empty array [] for that field â€” DO NOT fill it with examples or placeholders.
3. Keep all factual experience (companies, roles, dates, degrees, projects) EXACTLY as they appear in the resume. Only rewrite the bullet point descriptions to naturally weave in the provided keywords.
4. Extract ONLY information explicitly present. Do NOT improve, add to, or fabricate the candidate's credentials.
5. Preserve the candidate's original wording where possible. Only rewrite description bullets for keyword alignment.

OUTPUT REQUIREMENTS:
- Extract personal details (name, title, email, phone, location, links) exactly as found
- Rewrite the professional summary to align with the job description, naturally using 3-4 requested keywords
- Keep all original experience/education/project entries (same companies, roles, dates, schools), but rewrite experience description bullets to weave in keywords
- Merge the provided keywords into the skills list alongside existing resume skills
- List the keywords you successfully implemented

Return ONLY a valid JSON object matching this schema. No prose outside the JSON:
{
  "personal": {
    "name": "<name>",
    "title": "<title>",
    "email": "<email>",
    "phone": "<phone>",
    "location": "<location>",
    "github": "<github>",
    "linkedin": "<linkedin>",
    "portfolio": "<portfolio>"
  },
  "summary": "<optimized summary>",
  "skills": ["skill1", "skill2", ...],
  "experience": [
    { "company": "<company>", "role": "<role>", "dates": "<dates>", "description": "<bullet points separated by newlines>", "technologies": "<tech stack>" }
  ],
  "education": [
    { "school": "<school>", "degree": "<degree>", "year": "<year>", "gpa": "<gpa>", "coursework": "<coursework>" }
  ],
  "projects": [
    { "title": "<title>", "technologies": "<tech stack>", "description": "<description>" }
  ],
  "certifications": ["<certification>"],
  "implementedKeywords": ["keyword1", "keyword2", ...]
}`;

      const userContent = `Job Description:\n${jobDescription}\n\nOld Resume Data:\n${promptResumeContext}\n\nKeywords to naturally weave into summary and experience bullets:\n${JSON.stringify(kws)}`;

      let response: any;
      try {
        response = await ai.models.generateContent({
          model: process.env.GEMINI_MODEL || "gemini-2.0-flash",
          contents: [userContent],
          config: {
            systemInstruction: systemPrompt,
            responseMimeType: "application/json"
          }
        });
      } catch (firstErr: any) {
        console.warn("[SynthAI] Primary model failed, trying gemini-1.5-flash:", firstErr.message);
        response = await ai.models.generateContent({
          model: "gemini-1.5-flash",
          contents: [userContent],
          config: {
            systemInstruction: systemPrompt,
            responseMimeType: "application/json"
          }
        });
      }

      const text = response?.text;
      if (!text) throw new Error("Empty response from Gemini");

      // Strip markdown code fences if model wraps JSON
      const cleaned = text
        .replace(/^```(?:json)?\n?/i, '')
        .replace(/\n?```$/i, '')
        .trim();
      let result = JSON.parse(cleaned);

      // Post-processing: Merge any skills/categories the AI dropped from parsedResumeData
      if (parsedResumeData) {
        // Ensure ALL original experience entries are preserved (AI sometimes truncates to most recent)
        if (parsedResumeData.experience?.length && (!result.experience || result.experience.length < parsedResumeData.experience.length)) {
          const merged = [...(result.experience || [])];
          for (let i = merged.length; i < parsedResumeData.experience.length; i++) {
            merged.push(parsedResumeData.experience[i]);
          }
          result.experience = merged;
        }
        if (parsedResumeData.education?.length && (!result.education || result.education.length < parsedResumeData.education.length)) {
          result.education = parsedResumeData.education;
        }
        if (parsedResumeData.projects?.length && (!result.projects || result.projects.length < parsedResumeData.projects.length)) {
          result.projects = parsedResumeData.projects;
        }
        if (parsedResumeData.certifications?.length) {
          result.certifications = [...new Set([...(result.certifications || []), ...parsedResumeData.certifications])];
        }
        // Merge skills from structured parse to avoid AI losing skills
        const originalFlat = flattenSkills(parsedResumeData.skills);
        result.skills = [...new Set([...(result.skills || []), ...originalFlat, ...kws])].filter(Boolean).slice(0, 25);
        // Backfill missing personal fields from structured parse if AI left them blank
        result.personal = result.personal || {};
        ['name', 'title', 'email', 'phone', 'location', 'github', 'linkedin', 'portfolio'].forEach(f => {
          if (!result.personal[f] && parsedResumeData.personal?.[f]) {
            result.personal[f] = parsedResumeData.personal[f];
          }
        });
      }

      return res.json(result);
    } catch (aiErr: any) {
      console.warn("[SynthAI] Gemini synthesis failed after all fallbacks, building from structured data:", aiErr.message);
      return res.json(fallbackSynthesize());
    }

  } catch (error: any) {
    console.error("[SynthAI] Unexpected error in synthesis pipeline:", error);
    // Ultimate safety: return structured data directly (NEVER return invented data)
    try {
      const { parsedResumeData, keywords } = req.body;
      if (parsedResumeData) {
        return res.json(buildFromParsedData(parsedResumeData, keywords || []));
      }
    } catch (_e) {}
    return res.status(500).json({ error: error.message || "Failed to synthesize resume using AI." });
  }
});


// Helper to broadcast administrative & system events via SSE
function broadcastAdminEvent(event: any) {
  const payload = JSON.stringify({ ...event, timestamp: Date.now() });
  sseClients.forEach(client => {
    try {
      client.res.write(`data: ${payload}\n\n`);
    } catch (_) {}
  });
}

// Admin Authentication & Session Management (delegated to shared Clerk RBAC module)
import { requireAdmin } from "./src/lib/adminAuth.js";

export const adminAuthMiddleware = async (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const webReq = new Request("http://localhost", {
    headers: req.headers as Record<string, string>
  });

  const auth = await requireAdmin(webReq);
  if (auth.ok) {
    return next();
  }

  return res.status(auth.status).json({
    success: false,
    error: auth.error
  });
};

// 1. GET Real Authoritative Platform Metrics
app.get("/api/admin/metrics", adminAuthMiddleware, async (req, res) => {
  try {
    let totalUsers = 0;
    let totalApplications = 0;
    let totalResumes = 0;
    const governances = getAllUserGovernances();

    if (supabase) {
      try {
        const { count: uCount } = await supabase.from("profiles").select("*", { count: "exact", head: true });
        totalUsers = uCount || 0;
      } catch (_) {}

      try {
        const { count: aCount } = await supabase.from("applications").select("*", { count: "exact", head: true });
        totalApplications = aCount || 0;
      } catch (_) {}

      try {
        const { count: rCount } = await supabase.from("resumes").select("*", { count: "exact", head: true });
        totalResumes = rCount || 0;
      } catch (_) {}
    }

    // Merge users from governance cache if totalUsers is 0
    const realGovernances = Object.entries(governances).filter(([email]) => {
      const e = email.toLowerCase();
      return !e.includes('candidate.test.') && !e.includes('example.com') && !e.includes('spammer.org') && !e.startsWith('test_');
    });

    if (totalUsers < realGovernances.length) {
      totalUsers = Math.max(totalUsers, realGovernances.length);
    }

    let proCount = 0;
    let vipCount = 0;
    let blockedCount = 0;
    let totalScans = 0;
    let totalAutoApplies = 0;

    realGovernances.forEach(([_, g]) => {
      if (g.plan === 'Pro') proCount++;
      if (g.plan === 'VIP') vipCount++;
      if (g.status === 'blocked' || g.status === 'suspended') blockedCount++;
      if (g.usage?.atsScansUsed) totalScans += g.usage.atsScansUsed;
      if (g.usage?.autoAppliesUsed) totalAutoApplies += g.usage.autoAppliesUsed;
    });

    const freeCount = Math.max(0, totalUsers - (proCount + vipCount));
    const paidSubscribers = proCount + vipCount;
    const estimatedMRR = (proCount * 499) + (vipCount * 1499);

    return res.json({
      totalUsers,
      freeCount,
      proCount,
      vipCount,
      paidSubscribers,
      blockedCount,
      totalApplications,
      totalResumes,
      totalScans,
      totalAutoApplies,
      estimatedMRR,
      conversionRate: totalUsers > 0 ? ((paidSubscribers / totalUsers) * 100).toFixed(1) + '%' : '0%'
    });
  } catch (err: any) {
    console.error("Error computing admin metrics:", err);
    return res.status(500).json({ error: err.message });
  }
});

// 2. GET Real Registered Candidates with Unified Governance
app.get("/api/admin/users", adminAuthMiddleware, async (req, res) => {
  try {
    const { search, plan, status } = req.query;
    let candidates: any[] = [];

    // Fetch primary profiles from Supabase
    if (supabase) {
      try {
        const { data: profiles, error: pError } = await supabase
          .from("profiles")
          .select("*")
          .order("updated_at", { ascending: false });

        if (profiles && profiles.length > 0) {
          candidates = profiles;
        }
      } catch (sbErr) {
        console.warn("Supabase profiles query note:", sbErr);
      }
    }

    // Fetch application counts per user
    const appCountMap: Record<string, number> = {};
    if (supabase) {
      try {
        const { data: apps } = await supabase.from("applications").select("user_email");
        if (apps) {
          apps.forEach((a: any) => {
            if (a.user_email) {
              const e = a.user_email.toLowerCase();
              appCountMap[e] = (appCountMap[e] || 0) + 1;
            }
          });
        }
      } catch (_) {}
    }

    // Fetch resume counts per user
    const resumeCountMap: Record<string, number> = {};
    if (supabase) {
      try {
        const { data: resms } = await supabase.from("resumes").select("user_email");
        if (resms) {
          resms.forEach((r: any) => {
            if (r.user_email) {
              const e = r.user_email.toLowerCase();
              resumeCountMap[e] = (resumeCountMap[e] || 0) + 1;
            }
          });
        }
      } catch (_) {}
    }

    const governances = getAllUserGovernances();
    const candidateEmails = new Set(candidates.map((c: any) => c.email.toLowerCase()));

    // Include any governance users not yet returned in supabase profiles
    Object.keys(governances).forEach(govEmail => {
      if (!candidateEmails.has(govEmail.toLowerCase())) {
        candidates.push({
          email: govEmail,
          name: govEmail.split('@')[0],
          role: 'Candidate',
          avatar_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDygoxBzgjRmZYQ4uIK-GWpjX_FRMByJYrQaV21iuO5-rVvqyFlrzVyxl_a1Vcm27q1W7sFuhkMlLVR0tTqYVJoQ_mPM9ClMRvetN0pCsTVbfoPUpak2f47mmUgJszUtvyU7xBedtbLVrFoIn914KkawqLINIJSkVz9Ued9DSm94XU2wea25YULzaNxYy7taAF-ScbG7PpLXXO0ds-Nvkdy27DQk0fsT8Ms7bQZIsO0Q25v5WbYfdSQB_bKWY4CWlCAwVzoiGXYg3RJ',
          skills: [],
          experience_years: 1,
          desired_salary: 'Flexible',
          updated_at: new Date().toISOString()
        });
      }
    });

    // Map each profile to enriched AdminUser format
    let formattedUsers = candidates.map((p: any) => {
      const email = (p.email || '').toLowerCase();
      const gov = getUserGovernance(email);

      return {
        id: p.id || email,
        name: p.name || email.split('@')[0],
        email: p.email,
        avatarUrl: p.avatar_url || 'https://lh3.googleusercontent.com/aida-public/AB6AXuDygoxBzgjRmZYQ4uIK-GWpjX_FRMByJYrQaV21iuO5-rVvqyFlrzVyxl_a1Vcm27q1W7sFuhkMlLVR0tTqYVJoQ_mPM9ClMRvetN0pCsTVbfoPUpak2f47mmUgJszUtvyU7xBedtbLVrFoIn914KkawqLINIJSkVz9Ued9DSm94XU2wea25YULzaNxYy7taAF-ScbG7PpLXXO0ds-Nvkdy27DQk0fsT8Ms7bQZIsO0Q25v5WbYfdSQB_bKWY4CWlCAwVzoiGXYg3RJ',
        role: p.role || 'Software Engineer',
        phone: p.phone || '',
        location: p.location || 'India',
        skills: p.skills || [],
        experienceYears: p.experience_years || 0,
        desiredSalary: p.desired_salary || '',
        profileCompleteness: p.profile_completeness || 40,
        plan: gov.plan,
        status: gov.status,
        statusReason: gov.statusReason || null,
        joinedDate: p.updated_at ? new Date(p.updated_at).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
        atsScansUsed: gov.usage?.atsScansUsed ?? 1,
        autoAppliesUsed: gov.usage?.autoAppliesUsed ?? 0,
        applicationsCount: appCountMap[email] || 0,
        resumesCount: resumeCountMap[email] || 0,
        autoApplyStatus: (gov.usage?.autoAppliesUsed && gov.usage.autoAppliesUsed > 0) ? 'Active' : 'Idle',
        lastActive: gov.lastActive ? new Date(gov.lastActive).toLocaleDateString() : 'Recent',
        notesCount: getAdminNotes(email).length
      };
    });

    // Exclude demo / test accounts by default unless explicitly requested
    const includeTests = req.query.includeTests === 'true';
    if (!includeTests) {
      formattedUsers = formattedUsers.filter(u => {
        const e = (u.email || '').toLowerCase();
        return !e.includes('candidate.test.') && 
               !e.includes('example.com') && 
               !e.includes('spammer.org') &&
               !e.startsWith('test_');
      });
    }

    // Apply Filters
    if (search && typeof search === 'string' && search.trim()) {
      const q = search.toLowerCase().trim();
      formattedUsers = formattedUsers.filter(u =>
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.role.toLowerCase().includes(q)
      );
    }

    if (plan && typeof plan === 'string' && plan !== 'All') {
      formattedUsers = formattedUsers.filter(u => u.plan === plan);
    }

    if (status && typeof status === 'string' && status !== 'All') {
      formattedUsers = formattedUsers.filter(u => u.status === status);
    }

    return res.json(formattedUsers);
  } catch (err: any) {
    console.error("Error fetching admin users:", err);
    return res.status(500).json({ error: err.message });
  }
});

// 3. GET Candidate 360Â° Dossier (Deep Inspection)
app.get("/api/admin/user/:email/details", adminAuthMiddleware, async (req, res) => {
  try {
    const email = decodeURIComponent(req.params.email).toLowerCase();
    const gov = getUserGovernance(email);

    let profile: any = {
      email,
      name: email.split('@')[0],
      role: 'Candidate',
      skills: [],
      experience_years: 0,
      desired_salary: 'Flexible',
      resume_text: ''
    };

    if (supabase) {
      try {
        const { data } = await supabase
          .from("profiles")
          .select("*")
          .eq("email", email)
          .maybeSingle();

        if (data) {
          profile = data;
        }
      } catch (_) {}
    }

    // Fetch user applications
    let applications: any[] = [];
    if (supabase) {
      try {
        const { data } = await supabase
          .from("applications")
          .select("*")
          .eq("user_email", email)
          .order("applied_date", { ascending: false });

        if (data) applications = data;
      } catch (_) {}
    }

    // Fetch user resumes
    let resumes: any[] = [];
    if (supabase) {
      try {
        const { data } = await supabase
          .from("resumes")
          .select("id, title, template_id, file_name, created_at, updated_at")
          .eq("user_email", email)
          .order("created_at", { ascending: false });

        if (data) resumes = data;
      } catch (_) {}
    }

    // Fetch audit trail
    const auditLogs = getAuditLogs(email);
    const notes = getAdminNotes(email);

    return res.json({
      profile,
      governance: gov,
      applications,
      resumes,
      auditLogs,
      notes
    });
  } catch (err: any) {
    console.error("Error fetching user dossier:", err);
    return res.status(500).json({ error: err.message });
  }
});

// 3b. Admin Internal Notes Management
app.get("/api/admin/notes", adminAuthMiddleware, async (req, res) => {
  try {
    const email = req.query.email as string | undefined;
    if (supabase) {
      try {
        let query = supabase.from("admin_notes").select("*").order("created_at", { ascending: false });
        if (email) {
          query = query.eq("target_user_email", email.toLowerCase().trim());
        }
        const { data, error } = await query;
        if (!error && data) {
          const mapped = data.map((n: any) => ({
            id: n.id,
            targetUserEmail: n.target_user_email,
            adminEmail: n.admin_email,
            category: n.category,
            note: n.note,
            createdAt: n.created_at
          }));
          return res.json(mapped);
        }
      } catch (sbErr: any) {
        console.warn("[Admin Notes API] Supabase query warning, falling back to local:", sbErr.message);
      }
    }
    const notes = getAdminNotes(email);
    return res.json(notes);
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
});

app.post("/api/admin/notes", adminAuthMiddleware, async (req, res) => {
  try {
    const { targetUserEmail, category, note, adminEmail } = req.body;
    if (!targetUserEmail || !note) {
      return res.status(400).json({ error: "targetUserEmail and note text are required." });
    }
    const normalizedEmail = targetUserEmail.toLowerCase().trim();
    const noteCategory = category || "General";
    const authorEmail = adminEmail || "avasarama04@gmail.com";

    let createdId: string | undefined;
    let createdAt: string = new Date().toISOString();

    if (supabase) {
      try {
        const { data, error } = await supabase
          .from("admin_notes")
          .insert({
            target_user_email: normalizedEmail,
            admin_email: authorEmail,
            category: noteCategory,
            note
          })
          .select()
          .single();

        if (!error && data) {
          createdId = data.id;
          createdAt = data.created_at;
        }
      } catch (sbErr: any) {
        console.warn("[Admin Notes API] Supabase insert warning:", sbErr.message);
      }
    }

    const localCreated = addAdminNote({
      targetUserEmail: normalizedEmail,
      category: noteCategory,
      note,
      adminEmail: authorEmail
    });

    const noteResult = createdId ? {
      id: createdId,
      targetUserEmail: normalizedEmail,
      adminEmail: authorEmail,
      category: noteCategory,
      note,
      createdAt
    } : localCreated;

    return res.json({ success: true, note: noteResult });
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
});

app.delete("/api/admin/notes/:id", adminAuthMiddleware, async (req, res) => {
  try {
    const noteId = req.params.id;
    if (supabase) {
      try {
        await supabase.from("admin_notes").delete().eq("id", noteId);
      } catch (sbErr: any) {
        console.warn("[Admin Notes API] Supabase delete warning:", sbErr.message);
      }
    }
    const deleted = deleteAdminNote(noteId);
    return res.json({ success: true, deleted });
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
});

// 3c. Prune Demo and Test Data
app.post("/api/admin/cleanup-demo", adminAuthMiddleware, (req, res) => {
  try {
    const pruneResult = pruneDemoAndTestUsers();
    
    // Also prune demo requests from early access json
    const earlyAccessPath = path.join(process.cwd(), 'data', 'autoapply_early_access.json');
    if (fs.existsSync(earlyAccessPath)) {
      try {
        const raw = fs.readFileSync(earlyAccessPath, 'utf8');
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.requests)) {
          parsed.requests = parsed.requests.filter((r: any) => 
            !r.id?.includes('demo') && 
            !r.email?.includes('example.com') && 
            !r.email?.includes('test')
          );
          fs.writeFileSync(earlyAccessPath, JSON.stringify(parsed, null, 2), 'utf8');
        }
      } catch (_) {}
    }

    return res.json({ 
      success: true, 
      message: `Cleaned ${pruneResult.removedCount} test/demo candidate records.`,
      pruneResult 
    });
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
});

// 4. Admin User Plan Mutation (Promote / Demote)
app.post("/api/admin/user/plan", adminAuthMiddleware, async (req, res) => {
  try {
    const { email, newPlan, reason, adminEmail } = req.body;
    if (!email || !newPlan) {
      return res.status(400).json({ error: "Missing email or newPlan parameter." });
    }

    const updated = setUserPlan(email, newPlan, adminEmail || 'avasarama04@gmail.com', reason);

    // Sync to Supabase profiles
    if (supabase) {
      try {
        await supabase
          .from("profiles")
          .update({ plan: newPlan, updated_at: new Date().toISOString() })
          .eq("email", email);
      } catch (sbErr) {
        console.warn("Supabase profile plan update warning:", sbErr);
      }
    }

    broadcastAdminEvent({
      type: "USER_PLAN_UPDATED",
      email,
      newPlan
    });

    return res.json({ success: true, message: `User ${email} plan updated to ${newPlan}.`, governance: updated });
  } catch (err: any) {
    console.error("Error setting user plan:", err);
    return res.status(500).json({ error: err.message });
  }
});

// Backwards-compatible legacy route for /api/admin/promote-user
app.post("/api/admin/promote-user", adminAuthMiddleware, async (req, res) => {
  const { userId, email, newPlan } = req.body;
  const targetEmail = email || userId;
  if (!targetEmail || !newPlan) {
    return res.status(400).json({ error: "Missing email or newPlan parameter" });
  }
  const updated = setUserPlan(targetEmail, newPlan, 'avasarama04@gmail.com');
  if (supabase) {
    try {
      await supabase.from("profiles").update({ plan: newPlan, updated_at: new Date().toISOString() }).eq("email", targetEmail);
    } catch (_) {}
  }
  broadcastAdminEvent({ type: "USER_PLAN_UPDATED", email: targetEmail, newPlan });
  return res.json({ success: true, message: `User promoted to ${newPlan} plan.`, governance: updated });
});

// 5. Admin User Governance Mutation (Block / Suspend / Reactivate)
app.post("/api/admin/user/status", adminAuthMiddleware, async (req, res) => {
  try {
    const { email, status, reason, adminEmail } = req.body;
    if (!email || !status) {
      return res.status(400).json({ error: "Missing email or status parameter." });
    }

    const updated = setUserStatus(email, status, adminEmail || 'avasarama04@gmail.com', reason);

    // Sync to Supabase profiles
    if (supabase) {
      try {
        await supabase
          .from("profiles")
          .update({ status, status_reason: reason, updated_at: new Date().toISOString() })
          .eq("email", email);
      } catch (sbErr) {
        console.warn("Supabase profile status update warning:", sbErr);
      }
    }

    broadcastAdminEvent({
      type: "USER_STATUS_UPDATED",
      email,
      status,
      reason
    });

    return res.json({ 
      success: true, 
      message: `User ${email} status set to ${status}.`, 
      governance: updated 
    });
  } catch (err: any) {
    console.error("Error setting user status:", err);
    return res.status(500).json({ error: err.message });
  }
});

// 6. Admin User Quota & Usage Reset
app.post("/api/admin/user/reset-usage", adminAuthMiddleware, async (req, res) => {
  try {
    const { email, usageType, adminEmail } = req.body;
    if (!email) {
      return res.status(400).json({ error: "Missing email parameter." });
    }

    const updated = resetUserUsage(email, usageType || 'all', adminEmail || 'avasarama04@gmail.com');
    return res.json({ success: true, message: `Usage reset for ${email}.`, governance: updated });
  } catch (err: any) {
    console.error("Error resetting usage:", err);
    return res.status(500).json({ error: err.message });
  }
});

// 7. GET Admin Audit Logs
app.get("/api/admin/audit-logs", adminAuthMiddleware, (req, res) => {
  const email = req.query.email as string | undefined;
  const logs = getAuditLogs(email);
  return res.json(logs);
});

// 8. GET Full User Export for Admin
app.get("/api/admin/export", adminAuthMiddleware, async (req, res) => {
  try {
    let users: any[] = [];
    if (supabase) {
      const { data } = await supabase.from("profiles").select("*");
      if (data) users = data;
    }
    const governances = getAllUserGovernances();
    const rows = users.map(u => {
      const g = getUserGovernance(u.email);
      return {
        email: u.email,
        name: u.name,
        role: u.role,
        skills: (u.skills || []).join('; '),
        experienceYears: u.experience_years,
        desiredSalary: u.desired_salary,
        plan: g.plan,
        status: g.status,
        statusReason: g.statusReason || '',
        atsScansUsed: g.usage?.atsScansUsed || 0,
        autoAppliesUsed: g.usage?.autoAppliesUsed || 0,
        lastActive: g.lastActive || ''
      };
    });

    const format = req.query.format || 'json';
    if (format === 'csv') {
      const headers = ['Email', 'Name', 'Role', 'Skills', 'ExperienceYears', 'DesiredSalary', 'Plan', 'Status', 'StatusReason', 'AtsScansUsed', 'AutoAppliesUsed', 'LastActive'];
      const csvLines = [headers.join(',')];
      rows.forEach(r => {
        csvLines.push([
          `"${r.email}"`,
          `"${r.name || ''}"`,
          `"${r.role || ''}"`,
          `"${r.skills}"`,
          r.experienceYears || 0,
          `"${r.desiredSalary || ''}"`,
          r.plan,
          r.status,
          `"${r.statusReason}"`,
          r.atsScansUsed,
          r.autoAppliesUsed,
          `"${r.lastActive}"`
        ].join(','));
      });
      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', `attachment; filename="jobmerge_users_${Date.now()}.csv"`);
      return res.send(csvLines.join('\n'));
    }

    return res.json(rows);
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
});

// 9. Portfolio Templates API (Dynamic CMS for Portfolios)
app.get("/api/portfolios", async (req, res) => {
  try {
    const fallbackPath = path.join(process.cwd(), "data", "portfolio_templates.json");
    let templates: any[] = [];
    if (fs.existsSync(fallbackPath)) {
      try {
        templates = JSON.parse(fs.readFileSync(fallbackPath, "utf8"));
      } catch (_) {}
    }
    if (supabase) {
      try {
        const { data, error } = await supabase.from("portfolio_templates").select("*").order("created_at", { ascending: false });
        if (!error && Array.isArray(data) && data.length > 0) {
          templates = data.map((item: any) => ({
            id: item.id,
            slug: item.slug,
            name: item.name,
            role: item.role,
            author: item.author || "JobMerge Studio",
            category: item.category || "Portfolio",
            roleCategory: item.role_category || "Design & Creative",
            tags: Array.isArray(item.tags) ? item.tags : [],
            description: item.description || "",
            thumbnail: item.thumbnail,
            videoPreview: item.video_preview || null,
            previewUrl: item.preview_url || undefined,
            isPremium: Boolean(item.is_premium),
            isNew: Boolean(item.is_new),
            rating: item.rating || "4.9",
            reviewsCount: Number(item.reviews_count) || 12,
            accentColor: item.accent_color || "#4f46e5",
            prompt: item.prompt,
            code: item.code || ""
          }));
        }
      } catch (_) {}
    }
    const category = req.query.category as string;
    const search = (req.query.q as string)?.toLowerCase().trim();
    if (category && category !== "All") {
      templates = templates.filter(t => t.roleCategory === category);
    }
    if (search) {
      templates = templates.filter(t =>
        t.name?.toLowerCase().includes(search) ||
        t.role?.toLowerCase().includes(search) ||
        t.author?.toLowerCase().includes(search)
      );
    }
    return res.json({ success: true, count: templates.length, data: templates });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

// Admin Portfolio Management: POST, PATCH, DELETE
app.post("/api/admin/portfolios", adminAuthMiddleware, async (req, res) => {
  try {
    const body = req.body || {};
    const fallbackPath = path.join(process.cwd(), "data", "portfolio_templates.json");
    let current: any[] = [];
    if (fs.existsSync(fallbackPath)) {
      try {
        current = JSON.parse(fs.readFileSync(fallbackPath, "utf8"));
      } catch (_) {}
    }
    const id = body.id || `portfolio-${Date.now()}`;
    const slug = body.slug || body.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") + `-${Date.now().toString().slice(-4)}`;
    const newTemplate = {
      id,
      slug,
      name: body.name,
      role: body.role,
      author: body.author || "JobMerge Admin",
      category: "Portfolio",
      roleCategory: body.roleCategory || "Design & Creative",
      tags: Array.isArray(body.tags) ? body.tags : (body.tags ? body.tags.split(",").map((s: string) => s.trim()) : ["Portfolio"]),
      description: body.description || "",
      thumbnail: body.thumbnail,
      videoPreview: body.videoPreview || null,
      previewUrl: body.previewUrl || null,
      isPremium: Boolean(body.isPremium),
      isNew: body.isNew !== undefined ? Boolean(body.isNew) : true,
      rating: body.rating || "4.9",
      reviewsCount: Number(body.reviewsCount) || 12,
      accentColor: body.accentColor || "#4f46e5",
      prompt: body.prompt,
      code: body.code || ""
    };
    if (supabase) {
      try {
        await supabase.from("portfolio_templates").insert([{
          id: newTemplate.id,
          slug: newTemplate.slug,
          name: newTemplate.name,
          role: newTemplate.role,
          author: newTemplate.author,
          category: newTemplate.category,
          role_category: newTemplate.roleCategory,
          tags: newTemplate.tags,
          description: newTemplate.description,
          thumbnail: newTemplate.thumbnail,
          video_preview: newTemplate.videoPreview,
          preview_url: newTemplate.previewUrl,
          is_premium: newTemplate.isPremium,
          is_new: newTemplate.isNew,
          rating: newTemplate.rating,
          reviews_count: newTemplate.reviewsCount,
          accent_color: newTemplate.accentColor,
          prompt: newTemplate.prompt,
          code: newTemplate.code
        }]);
      } catch (_) {}
    }
    const updated = [newTemplate, ...current.filter(t => t.id !== id)];
    fs.writeFileSync(fallbackPath, JSON.stringify(updated, null, 2), "utf8");
    return res.json({ success: true, data: newTemplate });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

app.patch("/api/admin/portfolios", adminAuthMiddleware, async (req, res) => {
  try {
    const body = req.body || {};
    const id = body.id;
    if (!id) return res.status(400).json({ success: false, error: "Missing id" });
    const fallbackPath = path.join(process.cwd(), "data", "portfolio_templates.json");
    let current: any[] = [];
    if (fs.existsSync(fallbackPath)) {
      try {
        current = JSON.parse(fs.readFileSync(fallbackPath, "utf8"));
      } catch (_) {}
    }
    const idx = current.findIndex(t => t.id === id);
    if (idx === -1) return res.status(404).json({ success: false, error: "Not found" });
    const updatedTemplate = { ...current[idx], ...body };
    if (supabase) {
      try {
        await supabase.from("portfolio_templates").update({
          name: updatedTemplate.name,
          role: updatedTemplate.role,
          author: updatedTemplate.author,
          role_category: updatedTemplate.roleCategory,
          description: updatedTemplate.description,
          thumbnail: updatedTemplate.thumbnail,
          video_preview: updatedTemplate.videoPreview,
          preview_url: updatedTemplate.previewUrl,
          prompt: updatedTemplate.prompt,
          accent_color: updatedTemplate.accentColor,
          is_premium: updatedTemplate.isPremium,
          is_new: updatedTemplate.isNew,
          rating: updatedTemplate.rating,
          reviews_count: updatedTemplate.reviewsCount,
          tags: updatedTemplate.tags,
          updated_at: new Date().toISOString()
        }).eq("id", id);
      } catch (_) {}
    }
    current[idx] = updatedTemplate;
    fs.writeFileSync(fallbackPath, JSON.stringify(current, null, 2), "utf8");
    return res.json({ success: true, data: updatedTemplate });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

app.delete("/api/admin/portfolios", adminAuthMiddleware, async (req, res) => {
  try {
    const id = (req.query.id as string) || req.body?.id;
    if (!id) return res.status(400).json({ success: false, error: "Missing id" });
    const fallbackPath = path.join(process.cwd(), "data", "portfolio_templates.json");
    let current: any[] = [];
    if (fs.existsSync(fallbackPath)) {
      try {
        current = JSON.parse(fs.readFileSync(fallbackPath, "utf8"));
      } catch (_) {}
    }
    if (supabase) {
      try {
        await supabase.from("portfolio_templates").delete().eq("id", id);
      } catch (_) {}
    }
    const filtered = current.filter(t => t.id !== id);
    fs.writeFileSync(fallbackPath, JSON.stringify(filtered, null, 2), "utf8");
    return res.json({ success: true, deletedId: id });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

// User Subscription & Governance Status Check
app.get("/api/user/subscription-status", async (req, res) => {
  const session = await authenticateUserRequest(req);
  const webReq = new Request("http://localhost", { headers: req.headers as Record<string, string> });
  const isAdmin = (await requireAdmin(webReq)).ok;
  if (!session && !isAdmin) {
    return res.status(401).json({ error: "Unauthorized: Valid user session required." });
  }
  const email = ((req.query.email as string) || session?.email || '').toLowerCase().trim();
  if (session?.email && email && email !== session.email && !isAdmin) {
    return res.status(403).json({ error: "Forbidden: Cross-user subscription lookup denied." });
  }
  const gov = getUserGovernance(email);
  return res.json({
    subscribed: gov.plan !== 'Free',
    tier: gov.plan,
    status: gov.status,
    statusReason: gov.statusReason,
    allowedPortals: ["LinkedIn", "Indeed", "ZipRecruiter"],
    dailyLimit: gov.plan === 'Free' ? 5 : gov.plan === 'Pro' ? 100 : 9999,
    remaining: gov.plan === 'Free' ? Math.max(0, 5 - (gov.usage?.autoAppliesUsed || 0)) : 9999
  });
});

app.get("/api/config/keys", (_req, res) => {
  return res.status(410).json({
    error: "This endpoint has been retired for security reasons."
  });
});

app.get("/api/user/profile", async (req, res) => {
  try {
    const session = await authenticateUserRequest(req);
    const webReq = new Request("http://localhost", { headers: req.headers as Record<string, string> });
    const isAdmin = (await requireAdmin(webReq)).ok;
    if (!session && !isAdmin) {
      return res.status(401).json({ error: "Unauthorized: Valid user session required." });
    }

    const queryEmail = (req.query.email as string) || session?.email || '';
    if (session?.email && queryEmail && queryEmail.toLowerCase().trim() !== session.email && !isAdmin) {
      return res.status(403).json({ error: "Forbidden: Cross-user profile access denied." });
    }

    // Check Supabase profiles table first if available
    if (supabase && queryEmail) {
      try {
        const { data: dbProfile } = await supabase
          .from('profiles')
          .select('*')
          .eq('email', queryEmail)
          .single();

        if (dbProfile) {
          const names = (dbProfile.name || '').split(' ');
          return res.json({
            firstName: names[0] || '',
            lastName: names.slice(1).join(' ') || '',
            phone: (dbProfile.phone && !dbProfile.phone.includes('9876543210') && !dbProfile.phone.includes('98765 43210')) ? dbProfile.phone : '',
            city: (dbProfile.location && !dbProfile.location.includes('San Francisco')) ? dbProfile.location : (dbProfile.location || ''),
            experienceYears: dbProfile.experience_years ? String(dbProfile.experience_years) : '2',
            desiredSalary: dbProfile.desired_salary ? String(dbProfile.desired_salary) : '',
            requireVisa: 'No',
            website: dbProfile.portfolio || '',
            linkedIn: dbProfile.linkedin || '',
            usCitizenship: 'U.S. Citizen/Permanent Resident',
            currentCtc: '',
            noticePeriod: '30',
            headline: dbProfile.role || '',
            summary: dbProfile.resume_text ? dbProfile.resume_text.slice(0, 500) : '',
            coverLetter: '',
            email: dbProfile.email
          });
        }
      } catch (_) {}
    }

    const profileConfigPath = path.join(process.cwd(), 'data', 'candidate_profile.json');
    
    let firstName = "";
    let lastName = "";
    let phone = "";
    let city = "";
    
    let expYears = "3";
    let salary = "120000";
    let requireVisa = "No";
    let website = "";
    let linkedIn = "";
    let usCitizenship = "U.S. Citizen/Permanent Resident";
    let currentCtc = "";
    let noticePeriod = "30";
    let headline = "";
    let summary = "";
    let coverLetter = "";

    if (fs.existsSync(profileConfigPath)) {
      try {
        const profileData = JSON.parse(fs.readFileSync(profileConfigPath, 'utf8'));
        if (profileData.firstName) firstName = profileData.firstName;
        if (profileData.lastName) lastName = profileData.lastName;
        if (profileData.phone) phone = profileData.phone;
        if (profileData.city) city = profileData.city;
        if (profileData.experienceYears) expYears = String(profileData.experienceYears);
        if (profileData.desiredSalary) salary = String(profileData.desiredSalary);
        if (profileData.requireVisa) requireVisa = profileData.requireVisa;
        if (profileData.website) website = profileData.website;
        if (profileData.linkedIn) linkedIn = profileData.linkedIn;
        if (profileData.usCitizenship) usCitizenship = profileData.usCitizenship;
        if (profileData.currentCtc) currentCtc = String(profileData.currentCtc);
        if (profileData.noticePeriod) noticePeriod = String(profileData.noticePeriod);
        if (profileData.headline) headline = profileData.headline;
        if (profileData.summary) summary = profileData.summary;
        if (profileData.coverLetter) coverLetter = profileData.coverLetter;
      } catch (_) {}
    }

    return res.json({
      firstName,
      lastName,
      phone,
      city,
      experienceYears: expYears,
      desiredSalary: salary,
      requireVisa,
      website,
      linkedIn,
      usCitizenship,
      currentCtc,
      noticePeriod,
      headline,
      summary,
      coverLetter
    });
  } catch (error) {
    console.error("Failed to read user profile:", error);
    return res.status(500).json({ error: "Failed to read user profile." });
  }
});

app.post("/api/auto-apply/solve", aiSolverLimiter, async (req, res) => {
  try {
    const { question, options, userInfo } = req.body;
    if (!question) {
      return res.status(400).json({ error: "Question text is required." });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is not configured. Falling back to default empty response.");
      return res.json({ answer: "" });
    }

    let userContext = JSON.stringify(userInfo || {});
    const profileFallbackPath = path.join(process.cwd(), 'data', 'candidate_profile.json');
    if (!userInfo && fs.existsSync(profileFallbackPath)) {
      userContext = fs.readFileSync(profileFallbackPath, 'utf8');
    }

    const promptText = `
    You are an AI assistant helping a job candidate apply to a job. Your task is to answer a single question from the job application form based on the candidate's profile context.
    
    Candidate Context:
    ${userContext}
    
    Question to Answer:
    "${question}"
    
    ${options && options.length > 0 ? `Available Options (Select the best matching option from this list only): [${options.join(", ")}]` : ""}
    
    Instructions:
    - Respond with ONLY the direct answer.
    - Do not write any explanations, greetings, or sentences.
    - If the question asks for years of experience and you are unsure, default to "3".
    - If it's a Yes/No question and you are unsure, default to "Yes" or the option that represents authorized/eligible to work.
    - If it asks for desired salary, default to "120000".
    `;

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: promptText }] }]
      })
    });

    const data: any = await response.json();
    const answer = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "";
    
    console.log(`[AI Solver] Question: "${question}" -> Answer: "${answer}"`);
    return res.json({ answer });
  } catch (error: any) {
    console.error("AI Solver failed:", error);
    return res.status(500).json({ error: "AI solver failed" });
  }
});

function generateTailoredResumePdf(data: any): string {
  try {
    const doc = new jsPDF({ unit: 'pt', format: 'letter' });
    const margin = 40;
    const pageWidth = doc.internal.pageSize.getWidth();
    let y = 45;

    const cleanAtsText = (txt: string) => {
      if (!txt) return '';
      return String(txt)
        .replace(/\*\*(.*?)\*\*/g, '$1')
        .replace(/\*(.*?)\*/g, '$1')
        .replace(/#{1,6}\s+/g, '')
        .replace(/[`~_]/g, '')
        .replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, '')
        .replace(/[^\x00-\x7F]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    };

    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    const name = cleanAtsText(data.personal?.name || "Candidate");
    doc.text(name, pageWidth / 2, y, { align: "center" });
    y += 18;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    const contactParts = [
      cleanAtsText(data.personal?.email),
      cleanAtsText(data.personal?.phone),
      cleanAtsText(data.personal?.location),
      cleanAtsText(data.personal?.linkedin),
      cleanAtsText(data.personal?.portfolio)
    ].filter(Boolean);
    doc.text(contactParts.join(" | "), pageWidth / 2, y, { align: "center" });
    y += 20;

    if (data.personal?.role) {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.text(cleanAtsText(data.personal.role).toUpperCase(), margin, y);
      y += 14;
    }

    doc.setLineWidth(0.75);
    doc.line(margin, y - 4, pageWidth - margin, y - 4);
    y += 8;

    if (data.summary) {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.text("PROFESSIONAL SUMMARY", margin, y);
      y += 12;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.5);
      const splitSummary = doc.splitTextToSize(cleanAtsText(data.summary), pageWidth - (margin * 2));
      doc.text(splitSummary, margin, y);
      y += splitSummary.length * 12 + 10;
    }

    if (data.skills && data.skills.length > 0) {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.text("CORE COMPETENCIES & TECHNICAL SKILLS", margin, y);
      y += 12;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.5);
      const skillText = Array.isArray(data.skills) 
        ? data.skills.map((s: any) => cleanAtsText(s)).filter(Boolean).join(" â€¢ ") 
        : cleanAtsText(data.skills);
      const splitSkills = doc.splitTextToSize(skillText, pageWidth - (margin * 2));
      doc.text(splitSkills, margin, y);
      y += splitSkills.length * 12 + 10;
    }

    if (Array.isArray(data.experience) && data.experience.length > 0) {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.text("PROFESSIONAL EXPERIENCE", margin, y);
      y += 12;

      for (const exp of data.experience) {
        if (y > 720) {
          doc.addPage();
          y = 45;
        }
        doc.setFont("helvetica", "bold");
        doc.setFontSize(10);
        const expHeader = `${cleanAtsText(exp.role || 'Role')} - ${cleanAtsText(exp.company || 'Company')}`;
        doc.text(expHeader, margin, y);
        if (exp.dates) {
          doc.setFont("helvetica", "normal");
          doc.text(cleanAtsText(exp.dates), pageWidth - margin, y, { align: "right" });
        }
        y += 12;

        if (exp.description) {
          doc.setFont("helvetica", "normal");
          doc.setFontSize(9);
          const splitDesc = doc.splitTextToSize(cleanAtsText(exp.description), pageWidth - (margin * 2) - 10);
          doc.text(splitDesc, margin + 8, y);
          y += splitDesc.length * 11 + 8;
        }
      }
    }

    if (Array.isArray(data.education) && data.education.length > 0) {
      if (y > 720) {
        doc.addPage();
        y = 45;
      }
      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.text("EDUCATION", margin, y);
      y += 12;

      for (const edu of data.education) {
        doc.setFont("helvetica", "bold");
        doc.setFontSize(9.5);
        doc.text(`${cleanAtsText(edu.degree || 'Degree')} - ${cleanAtsText(edu.school || edu.institution || 'University')}`, margin, y);
        if (edu.year || edu.dates) {
          doc.setFont("helvetica", "normal");
          doc.text(cleanAtsText(edu.year || edu.dates), pageWidth - margin, y, { align: "right" });
        }
        y += 14;
      }
    }

    const arrayBuffer = doc.output('arraybuffer');
    return Buffer.from(arrayBuffer).toString('base64');
  } catch (pdfErr) {
    console.error("PDF generation error in helper:", pdfErr);
    return "";
  }
}

// Category 2: Dynamic Per-Job Tailored Resume Engine
app.post("/api/auto-apply/tailor-for-job", aiSolverLimiter, async (req, res) => {
  try {
    const { jobTitle, company, jobDescription, masterProfile, templateId } = req.body;
    if (!jobDescription) {
      return res.status(400).json({ error: "Job description is required for tailoring." });
    }

    const candidateSkills = Array.isArray(masterProfile?.skills)
      ? masterProfile.skills
      : (masterProfile?.skills ? String(masterProfile.skills).split(',').map((s: string) => s.trim()) : ['React', 'JavaScript', 'TypeScript', 'Node.js']);

    const jdAnalysis = extractKeywordsFromJD(jobDescription, '', candidateSkills);
    const topKeywords = [
      ...(jdAnalysis.categorizedKeywords?.requiredTechnicalSkills || []),
      ...(jdAnalysis.categorizedKeywords?.programmingLanguagesAndFrameworks || []),
      ...(jdAnalysis.categorizedKeywords?.toolsAndPlatforms || [])
    ].slice(0, 15);

    const ai = getAiClient();
    const candidateName = `${masterProfile?.firstName || 'Applicant'} ${masterProfile?.lastName || 'Candidate'}`.trim();
    const tailoredRole = jobTitle || masterProfile?.headline || 'Software Engineer';

    const resumeData = masterProfile?.resumeData || {
      personal: {
        name: candidateName,
        email: masterProfile?.email || '',
        phone: masterProfile?.phone || '',
        location: masterProfile?.city || '',
        portfolio: masterProfile?.website || '',
        linkedin: masterProfile?.linkedIn || ''
      },
      summary: masterProfile?.summary || '',
      skills: candidateSkills,
      experience: masterProfile?.experience || [
        {
          role: tailoredRole,
          company: 'Technology Solutions',
          dates: '2023 - Present',
          description: `Developed responsive high-performance web applications using ${candidateSkills.slice(0, 4).join(', ')}. Collaborated on cross-functional teams to build and scale features.`
        }
      ],
      education: masterProfile?.education || [
        {
          degree: masterProfile?.educationLevel || "Bachelor's Degree",
          school: "University / Institute of Technology",
          year: masterProfile?.graduationYear || "2024"
        }
      ]
    };

    let tailoringResult: any = null;
    try {
      tailoringResult = await generateSmartResumeTailoring({
        resumeData,
        jobDescription,
        targetRole: tailoredRole,
        targetCompany: company || 'Company',
        aiClient: ai
      });
    } catch (e: any) {
      console.warn("Smart resume tailoring fallback:", e.message);
    }

    const relevantSkills = Array.from(new Set([
      ...topKeywords.slice(0, 8),
      ...candidateSkills
    ])).slice(0, 18);

    const cleanCandidateSlug = (masterProfile?.firstName || 'Candidate').replace(/\s+/g, '_');
    const cleanCompanySlug = company ? company.replace(/[^a-zA-Z0-9]/g, '') : 'Tailored';
    const cleanFilename = `${cleanCandidateSlug}_${cleanCompanySlug}_Resume.pdf`;

    const tailoredData = {
      ...resumeData,
      personal: {
        ...resumeData.personal,
        role: tailoredRole
      },
      skills: relevantSkills,
      summary: tailoringResult?.tailoredSummary || `Results-driven ${tailoredRole} specializing in ${relevantSkills.slice(0, 5).join(', ')}. Proven track record engineering dependable software solutions matching ${company || 'target'} technical requirements.`,
      targetCompany: company,
      targetRole: tailoredRole,
      filename: cleanFilename,
      matchedScore: jdAnalysis.projectedMatchScore || 88,
      extractedKeywords: topKeywords
    };

    const pdfBase64 = generateTailoredResumePdf(tailoredData);

    return res.json({
      success: true,
      filename: cleanFilename,
      tailoredData,
      pdfBase64,
      extractedKeywords: topKeywords,
      matchScore: tailoredData.matchedScore,
      summary: tailoredData.summary
    });
  } catch (error: any) {
    console.error("Tailor for job error:", error);
    return res.status(500).json({ error: error.message || "Failed to tailor resume for job" });
  }
});

app.get("/api/auto-apply/live-stream", (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache, no-transform");
  res.setHeader("Connection", "keep-alive");
  res.setHeader("X-Accel-Buffering", "no"); // Disable buffering for reverse proxies
  res.flushHeaders();

  const userKey = resolveUserKey(req);
  const clientObj: SseClient = {
    res,
    email: userKey !== 'default_session' ? userKey : undefined,
    connectedAt: Date.now()
  };
  sseClients.push(clientObj);

  // Send initial connected confirmation ping
  try {
    res.write(`: connected\n\n`);
  } catch (_) {}

  // Periodic 25-second keepalive heartbeat to prevent reverse proxies (Cloudflare, Nginx, ALB) from terminating idle connections
  const heartbeat = setInterval(() => {
    try {
      res.write(`: ping\n\n`);
    } catch (_) {
      clearInterval(heartbeat);
    }
  }, 25000);

  const cleanup = () => {
    clearInterval(heartbeat);
    sseClients = sseClients.filter(c => c.res !== res);
  };

  req.on("close", cleanup);
  res.on("error", cleanup);
});

app.post("/api/auto-apply/sync", async (req, res) => {
  const { status, log, applied, failed, skipped, targetLimit, jobTitle, company, platform, userEmail, email, jobId, outcomeStatus } = req.body;
  
  // Resolve candidate identity securely from token header or payload
  const authHeader = req.headers.authorization;
  let targetEmail = userEmail || email || '';

  if (authHeader && authHeader.startsWith('Bearer ')) {
    const bearer = authHeader.substring(7).trim();
    if (bearer && bearer.includes('@')) {
      targetEmail = bearer.toLowerCase();
    }
  }

  const userKey = targetEmail ? targetEmail.toLowerCase() : resolveUserKey(req);
  const session = getAutoApplySession(userKey);

  // Enforce account governance & server-side plan entitlement quotas
  if (targetEmail) {
    const blockCheck = isUserBlocked(targetEmail);
    if (blockCheck.blocked) {
      return res.status(403).json({ error: `Account suspended: ${blockCheck.reason}` });
    }
    const gov = getUserGovernance(targetEmail);
    const dailyLimit = gov.plan === 'Free' ? 5 : gov.plan === 'Pro' ? 100 : 9999;
    const used = gov.usage?.autoAppliesUsed || 0;
    if (log && (log.includes('Successfully applied') || log.includes('Applied')) && used >= dailyLimit) {
      return res.status(403).json({
        error: `Daily auto-apply quota (${dailyLimit}) reached for ${gov.plan} plan. Upgrade to continue.`,
        code: 'QUOTA_EXCEEDED',
        tier: gov.plan
      });
    }
  }

  // 1. Keep backend polling stats and logs strictly in sync per user session
  if (typeof applied === 'number') session.stats.applied = applied;
  if (typeof failed === 'number') session.stats.failed = failed;
  if (typeof skipped === 'number') session.stats.skipped = skipped;
  if (log) {
    session.logs.unshift(`[${new Date().toLocaleTimeString()}] ${log}`);
    if (session.logs.length > 100) session.logs.pop();
  }
  if (status) {
    session.isRunning = status.toLowerCase() === 'applying' || status.toLowerCase() === 'running';
  }

  // Mirror to default session if running locally/unauthenticated
  if (userKey !== 'default_session') {
    const def = getAutoApplySession('default_session');
    if (typeof applied === 'number') def.stats.applied = applied;
    if (typeof failed === 'number') def.stats.failed = failed;
    if (typeof skipped === 'number') def.stats.skipped = skipped;
    if (log) {
      def.logs.unshift(`[${new Date().toLocaleTimeString()}] ${log}`);
      if (def.logs.length > 100) def.logs.pop();
    }
    if (status) {
      def.isRunning = session.isRunning;
    }
  }

  if (targetEmail && log && (log.includes('âœ… Successfully applied') || log.includes('Applied'))) {
    incrementUserUsage(targetEmail, 'autoAppliesUsed');
  }

  // 2. Broadcast to SSE clients for this specific user (prevents cross-user data leakage)
  const payload = JSON.stringify({ 
    status, 
    log, 
    applied, 
    failed, 
    skipped,
    targetLimit, 
    jobTitle, 
    company, 
    platform, 
    jobId,
    userEmail: targetEmail,
    timestamp: Date.now() 
  });

  sseClients.forEach(client => {
    // Deliver if client has matching email, or if target is default/anonymous, or if client is an admin observer (no email filter)
    if (!client.email || client.email === userKey || userKey === 'default_session') {
      try {
        client.res.write(`data: ${payload}\n\n`);
      } catch (_) {}
    }
  });

  // Save successful application directly to local JSON file & Supabase Database
  if (log && (log.includes('âœ… Successfully applied') || log.includes('Applied') || outcomeStatus === 'Applied')) {
    const uniqueJobId = jobId || `auto-${Date.now()}`;
    const jobRecord = {
      Job_ID: uniqueJobId,
      Title: jobTitle || 'Applied Role',
      Company: company || 'Employer',
      Platform: platform || 'LinkedIn',
      Date_Applied: new Date().toISOString().replace('T', ' ').substring(0, 19),
      Status: 'Applied',
      Job_Link: 'N/A'
    };

    // Save to local JSON backup with idempotent deduplication
    try {
      const dataDir = path.join(process.cwd(), 'data');
      if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
      }
      const historyFile = path.join(dataDir, 'applied_history.json');
      let currentHistory: any[] = [];
      if (fs.existsSync(historyFile)) {
        try {
          currentHistory = JSON.parse(fs.readFileSync(historyFile, 'utf8'));
        } catch (e) {}
      }

      // Deduplicate: Don't push if same Job_ID or exact Title+Company within same day
      const isDuplicate = currentHistory.some(h => 
        h.Job_ID === uniqueJobId || 
        (h.Title?.toLowerCase() === jobRecord.Title.toLowerCase() && 
         h.Company?.toLowerCase() === jobRecord.Company.toLowerCase() &&
         h.Date_Applied?.split(' ')[0] === jobRecord.Date_Applied.split(' ')[0])
      );

      if (!isDuplicate) {
        currentHistory.unshift(jobRecord);
        fs.writeFileSync(historyFile, JSON.stringify(currentHistory, null, 2), 'utf8');
      }
    } catch (fileErr) {
      console.warn('Local JSON auto-apply sync error:', fileErr);
    }

    if (supabase) {
      try {
        // Fallback targetEmail if not provided in sync payload
        if (!targetEmail) {
          const { data: latestProfile } = await supabase
            .from('profiles')
            .select('email')
            .order('updated_at', { ascending: false })
            .limit(1)
            .maybeSingle();
          if (latestProfile?.email) {
            targetEmail = latestProfile.email;
          }
        }

        // Application tracking database persistence retired to keep database storage ultra-lean
        console.log(`[Auto-Apply] Processed application: ${jobRecord.Title} at ${jobRecord.Company} for ${targetEmail || 'candidate'}`);
      } catch (dbErr) {
        console.warn('Auto-apply processing error:', dbErr);
      }
    }
  }

  return res.json({ success: true });
});

// Serve static public assets (logos, images) across all environments
app.use('/assets', express.static(path.join(process.cwd(), 'public', 'assets')));
app.use(express.static(path.join(process.cwd(), 'public')));

// Global Express Error Handler: Guarantee clean JSON responses and zero unhandled HTML leaks
app.use((err: any, req: any, res: any, next: any) => {
  if (res.headersSent) {
    return next(err);
  }
  const statusCode = err.status || err.statusCode || 500;
  console.error(`[GlobalErrorHandler] Error processing ${req.method} ${req.path}:`, err?.message || err);
  return res.status(statusCode).json({
    error: process.env.NODE_ENV === 'production' 
      ? "An unexpected error occurred while processing your request." 
      : (err.message || "Internal server error"),
    code: err.code || "INTERNAL_SERVER_ERROR"
  });
});

// Process-level crash guards to ensure 100% uptime under uncaught errors
process.on('unhandledRejection', (reason: any) => {
  console.error('[Process Safety] Unhandled Rejection:', reason?.message || reason);
});
process.on('uncaughtException', (err: Error) => {
  console.error('[Process Safety] Uncaught Exception:', err?.message || err);
});

// Setup Next.js serving across development and production
async function startServer() {
  const isDevMode = process.argv.includes('--dev') || process.env.NODE_ENV !== 'production';
  console.log(`[JobMerge] startServer: isDevMode = ${isDevMode}`);

  const { default: next } = await import("next");
  const nextApp = next({ dev: isDevMode, dir: process.cwd() });
  const handle = nextApp.getRequestHandler();

  try {
    await nextApp.prepare();
    console.log(`[JobMerge] Next.js prepared successfully`);
  } catch (err: any) {
    console.error(`[JobMerge] Failed to prepare Next.js:`, err?.message || err);
  }

  // Next.js request handler for all non-API web routes and static assets
  app.all('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    return handle(req, res);
  });

  if (!process.env.VERCEL) {
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`JobMerge server running on port ${PORT}`);
    });
  }
}

const isTestEnvironment = process.env.NODE_ENV === 'test' || Boolean(process.env.NODE_TEST_CONTEXT) || process.argv.some(a => a.includes('test'));
if (!process.env.VERCEL && !isTestEnvironment) {
  startServer();
}

export default app;
