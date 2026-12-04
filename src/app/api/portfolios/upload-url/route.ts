import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';
import { S3Client, PutObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { checkRateLimit, RATE_LIMIT_PROFILES } from '@/src/utils/rateLimiter';

const MAX_IMAGE_BYTES = 2 * 1024 * 1024; // 2 MB
const MAX_VIDEO_BYTES = 4 * 1024 * 1024; // 4 MB

const ALLOWED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
const ALLOWED_VIDEO_TYPES = new Set(['video/mp4', 'video/webm']);
const BUCKET_NAME = 'portfolio-media';

function getR2Config() {
  const accountId = process.env.R2_ACCOUNT_ID?.trim();
  const accessKeyId = process.env.R2_ACCESS_KEY_ID?.trim();
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY?.trim();
  const bucketName = process.env.R2_BUCKET_NAME?.trim();
  const publicUrl = process.env.R2_PUBLIC_URL?.trim()?.replace(/\/$/, '');

  if (!accountId || !accessKeyId || !secretAccessKey || !bucketName || !publicUrl) {
    return null;
  }

  const client = new S3Client({
    region: 'auto',
    endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
    credentials: { accessKeyId, secretAccessKey },
  });

  return { client, bucketName, publicUrl };
}

function getAdminSupabase() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return null;
  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

function getExtension(mimeType: string): string {
  switch (mimeType) {
    case 'image/jpeg':
      return 'jpg';
    case 'image/png':
      return 'png';
    case 'image/webp':
      return 'webp';
    case 'image/gif':
      return 'gif';
    case 'video/mp4':
      return 'mp4';
    case 'video/webm':
      return 'webm';
    default:
      return 'bin';
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.userId) {
      return NextResponse.json({ success: false, error: 'Sign in required to upload media.' }, { status: 401 });
    }

    const rateCheck = checkRateLimit(`portfolio-upload:${session.userId}`, RATE_LIMIT_PROFILES.mediaUpload);
    if (!rateCheck.success) {
      return NextResponse.json(
        {
          success: false,
          error: `Upload rate limit reached. Please wait ${rateCheck.retryAfterSeconds}s before uploading again.`,
        },
        { status: 429, headers: { 'Retry-After': String(rateCheck.retryAfterSeconds) } }
      );
    }

    const body = await request.json();
    const mediaType = body?.mediaType === 'video' ? 'video' : 'image';
    const contentType = typeof body?.contentType === 'string' ? body.contentType.toLowerCase().trim() : '';
    const fileSize = Number(body?.fileSize || 0);
    const slotId = typeof body?.slotId === 'string' ? body.slotId.replace(/[^a-zA-Z0-9_-]/g, '') : 'slot';

    if (mediaType === 'image') {
      if (!ALLOWED_IMAGE_TYPES.has(contentType)) {
        return NextResponse.json(
          { success: false, error: 'Unsupported image format. Use JPG, PNG, WebP, or GIF.' },
          { status: 400 }
        );
      }
      if (!fileSize || fileSize > MAX_IMAGE_BYTES) {
        return NextResponse.json(
          { success: false, error: 'Image size exceeds the 2 MB maximum limit.' },
          { status: 400 }
        );
      }
    } else {
      if (!ALLOWED_VIDEO_TYPES.has(contentType)) {
        return NextResponse.json(
          { success: false, error: 'Unsupported video format. Use MP4 or WebM.' },
          { status: 400 }
        );
      }
      if (!fileSize || fileSize > MAX_VIDEO_BYTES) {
        return NextResponse.json(
          { success: false, error: 'Video size exceeds the 4 MB maximum limit.' },
          { status: 400 }
        );
      }
    }

    const ext = getExtension(contentType);
    // Strictly namespace every object under the authenticated user's Clerk ID
    const objectPath = `${session.userId}/${slotId}-${Date.now()}.${ext}`;

    // 1. Prefer Cloudflare R2 if configured
    const r2 = getR2Config();
    if (r2) {
      const command = new PutObjectCommand({
        Bucket: r2.bucketName,
        Key: objectPath,
        ContentType: contentType,
        ContentLength: fileSize,
      });
      const signedUrl = await getSignedUrl(r2.client, command, { expiresIn: 300 });
      return NextResponse.json({
        success: true,
        provider: 'r2',
        signedUrl,
        path: objectPath,
        publicUrl: `${r2.publicUrl}/${objectPath}`,
        maxBytes: mediaType === 'image' ? MAX_IMAGE_BYTES : MAX_VIDEO_BYTES,
      });
    }

    // 2. Fallback to Supabase Storage
    const adminSupabase = getAdminSupabase();
    if (!adminSupabase) {
      return NextResponse.json(
        { success: false, error: 'Neither Cloudflare R2 nor Supabase Storage is configured on the server.' },
        { status: 503 }
      );
    }

    const { data, error } = await adminSupabase.storage
      .from(BUCKET_NAME)
      .createSignedUploadUrl(objectPath);

    if (error || !data) {
      return NextResponse.json(
        { success: false, error: error?.message || 'Could not create upload URL. Ensure the portfolio-media bucket exists.' },
        { status: 500 }
      );
    }

    const { data: publicData } = adminSupabase.storage.from(BUCKET_NAME).getPublicUrl(objectPath);

    return NextResponse.json({
      success: true,
      provider: 'supabase',
      signedUrl: data.signedUrl,
      token: data.token,
      path: objectPath,
      publicUrl: publicData.publicUrl,
      maxBytes: mediaType === 'image' ? MAX_IMAGE_BYTES : MAX_VIDEO_BYTES,
    });
  } catch (err: any) {
    console.error('[portfolio upload-url] Error:', err);
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to prepare media upload.' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const session = await auth();
    if (!session?.userId) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const objectPath = searchParams.get('path')?.trim();
    // Enforce strict per-user ownership: users can ONLY delete objects inside their own prefix
    if (!objectPath || objectPath.includes('..') || !objectPath.startsWith(`${session.userId}/`)) {
      return NextResponse.json({ success: false, error: 'Forbidden: invalid media path.' }, { status: 403 });
    }

    const r2 = getR2Config();
    if (r2) {
      await r2.client.send(
        new DeleteObjectCommand({
          Bucket: r2.bucketName,
          Key: objectPath,
        })
      );
      return NextResponse.json({ success: true, provider: 'r2' });
    }

    const adminSupabase = getAdminSupabase();
    if (!adminSupabase) {
      return NextResponse.json({ success: false, error: 'Storage not configured.' }, { status: 503 });
    }

    const { error } = await adminSupabase.storage.from(BUCKET_NAME).remove([objectPath]);
    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, provider: 'supabase' });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || 'Delete failed.' }, { status: 500 });
  }
}
