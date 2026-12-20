import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';
import { checkRateLimit, RATE_LIMIT_PROFILES } from '@/src/utils/rateLimiter';

const BUCKET_NAME = 'portfolio-source-zips';

function getAdminSupabase() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return null;
  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export async function GET(request: Request) {
  try {
    const session = await auth();
    if (!session?.userId) {
      return NextResponse.json({ success: false, error: 'Sign in required to download source code.' }, { status: 401 });
    }

    const rateCheck = checkRateLimit(`portfolio-dl:${session.userId}`, RATE_LIMIT_PROFILES.api);
    if (!rateCheck.success) {
      return NextResponse.json(
        { success: false, error: 'Too many download requests. Please wait a moment.' },
        { status: 429, headers: { 'Retry-After': String(rateCheck.retryAfterSeconds) } }
      );
    }

    const { searchParams } = new URL(request.url);
    const slug = searchParams.get('slug')?.trim();
    if (!slug) {
      return NextResponse.json({ success: false, error: 'Template slug is required.' }, { status: 400 });
    }

    const adminSupabase = getAdminSupabase();
    if (!adminSupabase) {
      return NextResponse.json({ success: false, error: 'Database/Storage not configured.' }, { status: 503 });
    }

    const { data: tpl } = await adminSupabase
      .from('portfolio_templates')
      .select('slug, price_inr, is_premium, source_zip_path, source_zip_url')
      .eq('slug', slug)
      .maybeSingle();

    const priceInr = typeof tpl?.price_inr === 'number' ? tpl.price_inr : 199;

    // Check if template is free or user has a verified paid purchase
    if (priceInr > 0) {
      const { data: purchase } = await adminSupabase
        .from('portfolio_purchases')
        .select('id, status')
        .eq('user_id', session.userId)
        .eq('template_slug', slug)
        .eq('status', 'paid')
        .maybeSingle();

      if (!purchase) {
        return NextResponse.json(
          {
            success: false,
            requiresPayment: true,
            priceInr,
            error: `Purchase required (₹${priceInr}) to download source code.`,
          },
          { status: 402 }
        );
      }
    }

    // Return external URL if admin provided one
    if (tpl?.source_zip_url) {
      return NextResponse.json({
        success: true,
        downloadUrl: tpl.source_zip_url,
        fileName: `${slug}.zip`,
      });
    }

    // Otherwise issue a 60-second signed download URL from private Supabase Storage
    const zipPath = tpl?.source_zip_path || `${slug}.zip`;
    const { data: signed, error: signErr } = await adminSupabase.storage
      .from(BUCKET_NAME)
      .createSignedUrl(zipPath, 60, { download: `${slug}.zip` });

    if (signErr || !signed?.signedUrl) {
      return NextResponse.json(
        {
          success: false,
          error: 'Source ZIP has not been uploaded for this template yet. Please check back soon.',
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      downloadUrl: signed.signedUrl,
      fileName: `${slug}.zip`,
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || 'Download failed.' }, { status: 500 });
  }
}
