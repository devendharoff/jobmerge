import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { verifyAdminRequest } from '@/src/lib/adminAuth';

const MAX_ZIP_BYTES = 50 * 1024 * 1024; // 50 MB
const BUCKET_NAME = 'portfolio-source-zips';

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
    if (!verifyAdminRequest(request)) {
      return NextResponse.json({ success: false, error: 'Unauthorized: Admin privileges required.' }, { status: 403 });
    }

    const body = await request.json();
    const rawSlug = typeof body?.slug === 'string' ? body.slug.trim() : '';
    const cleanSlug = rawSlug.replace(/[^a-zA-Z0-9_-]/g, '-');
    const fileSize = Number(body?.fileSize || 0);

    if (!cleanSlug) {
      return NextResponse.json({ success: false, error: 'Template slug is required.' }, { status: 400 });
    }
    if (fileSize > MAX_ZIP_BYTES) {
      return NextResponse.json({ success: false, error: 'ZIP file exceeds 50 MB limit.' }, { status: 400 });
    }

    const adminSupabase = getAdminSupabase();
    if (!adminSupabase) {
      return NextResponse.json({ success: false, error: 'Supabase Storage not configured.' }, { status: 503 });
    }

    const objectPath = `${cleanSlug}.zip`;
    // Remove existing object if replacing so upsert always succeeds cleanly
    await adminSupabase.storage.from(BUCKET_NAME).remove([objectPath]).catch(() => {});

    const { data, error } = await adminSupabase.storage
      .from(BUCKET_NAME)
      .createSignedUploadUrl(objectPath);

    if (error || !data) {
      return NextResponse.json(
        { success: false, error: error?.message || 'Could not create signed upload URL.' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      signedUrl: data.signedUrl,
      token: data.token,
      path: objectPath,
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || 'Upload URL failed.' }, { status: 500 });
  }
}
