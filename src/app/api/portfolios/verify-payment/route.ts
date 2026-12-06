import { NextResponse } from 'next/server';
import crypto from 'crypto';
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
    const amountInr = Number(body?.amountInr || 199);

    if (!slug || !orderId || !paymentId || !signature) {
      return NextResponse.json({ success: false, error: 'Missing payment verification fields.' }, { status: 400 });
    }

    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keySecret) {
      return NextResponse.json({ success: false, error: 'Razorpay secret not configured.' }, { status: 503 });
    }

    const expectedSig = crypto
      .createHmac('sha256', keySecret)
      .update(`${orderId}|${paymentId}`)
      .digest('hex');

    if (expectedSig !== signature) {
      return NextResponse.json({ success: false, error: 'Invalid payment signature.' }, { status: 400 });
    }

    const adminSupabase = getAdminSupabase();
    if (!adminSupabase) {
      return NextResponse.json({ success: false, error: 'Database not configured.' }, { status: 503 });
    }

    const { error } = await adminSupabase
      .from('portfolio_purchases')
      .upsert(
        {
          user_id: session.userId,
          template_slug: slug,
          razorpay_order_id: orderId,
          razorpay_payment_id: paymentId,
          amount_inr: amountInr,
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
