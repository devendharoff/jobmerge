import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import Razorpay from 'razorpay';
import { createClient } from '@supabase/supabase-js';
import { checkRateLimit, RATE_LIMIT_PROFILES } from '@/src/utils/rateLimiter';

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
      return NextResponse.json({ success: false, error: 'Sign in required to purchase template.' }, { status: 401 });
    }

    const rateCheck = checkRateLimit(`portfolio-checkout:${session.userId}`, RATE_LIMIT_PROFILES.payment);
    if (!rateCheck.success) {
      return NextResponse.json(
        { success: false, error: `Too many checkout attempts. Try again in ${rateCheck.retryAfterSeconds}s.` },
        { status: 429, headers: { 'Retry-After': String(rateCheck.retryAfterSeconds) } }
      );
    }

    const body = await request.json();
    const slug = typeof body?.slug === 'string' ? body.slug.trim() : '';
    if (!slug) {
      return NextResponse.json({ success: false, error: 'Template slug is required.' }, { status: 400 });
    }

    const keyId = process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keyId || !keySecret) {
      return NextResponse.json(
        { success: false, error: 'Razorpay payment keys are not configured on the server.' },
        { status: 503 }
      );
    }

    let priceInr = 199;
    let templateName = slug;

    const adminSupabase = getAdminSupabase();
    if (adminSupabase) {
      const { data: tpl } = await adminSupabase
        .from('portfolio_templates')
        .select('name, price_inr')
        .eq('slug', slug)
        .maybeSingle();
      if (tpl) {
        if (typeof tpl.price_inr === 'number' && tpl.price_inr >= 0) priceInr = tpl.price_inr;
        if (tpl.name) templateName = tpl.name;
      }
    }

    if (priceInr === 0) {
      return NextResponse.json({ success: true, free: true, priceInr: 0 });
    }

    const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });
    const amountPaise = Math.round(priceInr * 100);
    const receipt = `pf_${slug.slice(0, 16)}_${Date.now().toString().slice(-8)}`;

    const order = await razorpay.orders.create({
      amount: amountPaise,
      currency: 'INR',
      receipt,
      notes: {
        userId: session.userId,
        templateSlug: slug,
      },
    });

    return NextResponse.json({
      success: true,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      priceInr,
      templateName,
      keyId,
    });
  } catch (err: any) {
    console.error('[portfolio checkout] Error:', err);
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to initiate payment.' },
      { status: 500 }
    );
  }
}
