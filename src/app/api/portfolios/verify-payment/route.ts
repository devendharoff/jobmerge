import { NextResponse } from 'next/server';
import crypto from 'crypto';
import Razorpay from 'razorpay';
import { auth } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

function getAdminSupabase() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return null;
  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.userId) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const slug = typeof body?.slug === 'string' ? body.slug.trim() : '';
    const orderId = typeof body?.razorpay_order_id === 'string' ? body.razorpay_order_id.trim() : '';
    const paymentId = typeof body?.razorpay_payment_id === 'string' ? body.razorpay_payment_id.trim() : '';
    const signature = typeof body?.razorpay_signature === 'string' ? body.razorpay_signature.trim() : '';

    if (!slug || !orderId || !paymentId || !signature) {
      return NextResponse.json({ success: false, error: 'Missing payment verification fields.' }, { status: 400 });
    }

    const keyId = process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keyId || !keySecret) {
      return NextResponse.json({ success: false, error: 'Razorpay keys not configured.' }, { status: 503 });
    }

    const expectedSig = crypto
      .createHmac('sha256', keySecret)
      .update(`${orderId}|${paymentId}`)
      .digest('hex');

    const expectedBuf = Buffer.from(expectedSig, 'utf8');
    const receivedBuf = Buffer.from(signature, 'utf8');
    if (expectedBuf.length !== receivedBuf.length || !crypto.timingSafeEqual(expectedBuf, receivedBuf)) {
      return NextResponse.json({ success: false, error: 'Invalid payment signature.' }, { status: 400 });
    }

    const adminSupabase = getAdminSupabase();
    if (!adminSupabase) {
      return NextResponse.json({ success: false, error: 'Database not configured.' }, { status: 503 });
    }

    // Look up authoritative template price server-side (never trust client amountInr)
    const { data: tpl } = await adminSupabase
      .from('portfolio_templates')
      .select('price_inr')
      .eq('slug', slug)
      .maybeSingle();
    const expectedPriceInr = typeof tpl?.price_inr === 'number' && tpl.price_inr >= 0 ? tpl.price_inr : 199;
    const expectedPaise = Math.round(expectedPriceInr * 100);

    // Prevent payment replay across different users or templates
    const { data: existingPayment } = await adminSupabase
      .from('portfolio_purchases')
      .select('user_id, template_slug, status')
      .eq('razorpay_payment_id', paymentId)
      .maybeSingle();

    if (existingPayment) {
      if (existingPayment.user_id !== session.userId || existingPayment.template_slug !== slug) {
        return NextResponse.json({ success: false, error: 'Forbidden: Payment already claimed.' }, { status: 403 });
      }
      if (existingPayment.status === 'paid') {
        return NextResponse.json({ success: true, unlocked: true, duplicate: true });
      }
    }

    // Verify order status, amount, and ownership directly with Razorpay API
    const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });
    let order: any;
    try {
      order = await razorpay.orders.fetch(orderId);
    } catch {
      return NextResponse.json({ success: false, error: 'Unable to verify order with payment gateway.' }, { status: 502 });
    }

    if (!order || order.status !== 'paid' || Number(order.amount) !== expectedPaise) {
      return NextResponse.json(
        { success: false, error: 'Order payment status or amount does not match template price.' },
        { status: 400 }
      );
    }

    const orderNotes = (order.notes || {}) as Record<string, any>;
    if (orderNotes.userId !== session.userId || orderNotes.templateSlug !== slug) {
      return NextResponse.json(
        { success: false, error: 'Forbidden: Order ownership or template mismatch.' },
        { status: 403 }
      );
    }

    const { error } = await adminSupabase
      .from('portfolio_purchases')
      .upsert(
        {
          user_id: session.userId,
          template_slug: slug,
          razorpay_order_id: orderId,
          razorpay_payment_id: paymentId,
          amount_inr: expectedPriceInr,
          status: 'paid',
        },
        { onConflict: 'user_id,template_slug' }
      );

    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, unlocked: true });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || 'Verification failed.' }, { status: 500 });
  }
}
