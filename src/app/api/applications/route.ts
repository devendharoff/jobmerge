import { NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { supabase } from '@/src/supabaseClient';
import { sanitizeInput, isValidEmail } from '@/src/utils/security';
import { checkRateLimit, RATE_LIMIT_PROFILES } from '@/src/utils/rateLimiter';

/**
 * Resolves verified caller identity using Clerk server session or Admin API key.
 * Strictly guarantees that user_email cannot be spoofed across API boundaries.
 */
async function getAuthenticatedUserEmail(request: Request): Promise<string | null> {
  // 1. Check primary Clerk Server Session
  try {
    const session = await auth();
    if (session?.userId) {
      const user = await currentUser();
      const email = user?.primaryEmailAddress?.emailAddress || user?.emailAddresses?.[0]?.emailAddress;
      if (email && isValidEmail(email)) {
        return email.toLowerCase().trim();
      }
    }
  } catch (err) {
    console.warn('Clerk session resolution fallback:', err);
  }

  // 2. Check Bearer Token (for Super Admin or server-to-server integration)
  const authHeader = request.headers.get('authorization');
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.slice(7).trim();
    if (process.env.ADMIN_PASSWORD && token === process.env.ADMIN_PASSWORD) {
      return (process.env.ADMIN_EMAIL || 'avasarama04@gmail.com').toLowerCase().trim();
    }
  }

  return null;
}

/**
 * Validates request Origin/Referer headers to prevent Cross-Site Request Forgery (CSRF).
 */
function validateOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (!origin || !host) return true; // Direct/same-origin fetches without origin header are allowed

  try {
    const originHost = new URL(origin).host;
    if (originHost === host) return true;
    if (originHost.includes('localhost') || originHost.includes('127.0.0.1')) return true;
    if (process.env.APP_URL && new URL(process.env.APP_URL).host === originHost) return true;
    return false;
  } catch {
    return false;
  }
}

// -----------------------------------------------------------------------------
// GET /api/applications - Retrieve authenticated user's job applications
// -----------------------------------------------------------------------------
export async function GET(request: Request) {
  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0] || '127.0.0.1';
    const rateCheck = checkRateLimit(`apps-get:${ip}`, RATE_LIMIT_PROFILES.api);
    if (!rateCheck.success) {
      return NextResponse.json(
        { error: 'Rate limit exceeded. Too many requests.' },
        { status: 429, headers: { 'Retry-After': String(rateCheck.retryAfterSeconds) } }
      );
    }

    const userEmail = await getAuthenticatedUserEmail(request);
    if (!userEmail) {
      return NextResponse.json(
        { error: 'Unauthorized: You must be signed in to view your applications.', applications: [] },
        { status: 401 }
      );
    }

    // IDOR Defense: If an email param was supplied, verify it matches the authenticated session
    const { searchParams } = new URL(request.url);
    const requestedEmail = searchParams.get('email');
    if (requestedEmail && requestedEmail.toLowerCase().trim() !== userEmail) {
      return NextResponse.json(
        { error: 'Forbidden: You cannot access applications belonging to another candidate.' },
        { status: 403 }
      );
    }

    // Query database strictly bounded to authenticated user email
    const { data, error } = await supabase
      .from('applications')
      .select('*')
      .eq('user_email', userEmail)
      .order('applied_date', { ascending: false });

    if (error) {
      return NextResponse.json({ applications: [] }, { status: 500 });
    }

    return NextResponse.json({ applications: data || [] });
  } catch {
    return NextResponse.json({ applications: [] }, { status: 500 });
  }
}

// -----------------------------------------------------------------------------
// POST /api/applications - Save a new job application record
// -----------------------------------------------------------------------------
export async function POST(request: Request) {
  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0] || '127.0.0.1';
    const rateCheck = checkRateLimit(`apps-post:${ip}`, RATE_LIMIT_PROFILES.api);
    if (!rateCheck.success) {
      return NextResponse.json(
        { error: 'Rate limit exceeded. Too many requests.' },
        { status: 429, headers: { 'Retry-After': String(rateCheck.retryAfterSeconds) } }
      );
    }

    // CSRF Guard
    if (!validateOrigin(request)) {
      return NextResponse.json({ error: 'Forbidden: Invalid request origin.' }, { status: 403 });
    }

    const userEmail = await getAuthenticatedUserEmail(request);
    if (!userEmail) {
      return NextResponse.json(
        { error: 'Unauthorized: You must be signed in to submit an application.' },
        { status: 401 }
      );
    }

    const body = await request.json();
    if (!body) {
      return NextResponse.json({ error: 'Valid application payload is required.' }, { status: 400 });
    }

    const newAppRecord = {
      id: body.id ? sanitizeInput(String(body.id)) : `app-${Date.now()}`,
      user_email: userEmail, // Enforce authenticated identity - ignore any client spoof attempt
      job_id: body.jobId ? sanitizeInput(String(body.jobId)) : `manual-${Date.now()}`,
      job_title: sanitizeInput(body.jobTitle || 'Application'),
      company: sanitizeInput(body.company || 'Company'),
      applied_date: body.appliedDate || new Date().toISOString().split('T')[0],
      status: sanitizeInput(body.status || 'Applied'),
      notes: sanitizeInput(body.notes || ''),
      platform: sanitizeInput(body.platform || 'Direct'),
      logo_url: body.logoUrl ? sanitizeInput(String(body.logoUrl)) : ''
    };

    const { error } = await supabase.from('applications').insert([newAppRecord]);
    if (error) {
      return NextResponse.json({ error: error.message, success: false }, { status: 500 });
    }

    return NextResponse.json({ success: true, application: newAppRecord });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'Server error', success: false }, { status: 500 });
  }
}

// -----------------------------------------------------------------------------
// PATCH /api/applications - Update application status or candidate notes
// -----------------------------------------------------------------------------
export async function PATCH(request: Request) {
  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0] || '127.0.0.1';
    const rateCheck = checkRateLimit(`apps-patch:${ip}`, RATE_LIMIT_PROFILES.api);
    if (!rateCheck.success) {
      return NextResponse.json(
        { error: 'Rate limit exceeded. Too many requests.' },
        { status: 429, headers: { 'Retry-After': String(rateCheck.retryAfterSeconds) } }
      );
    }

    if (!validateOrigin(request)) {
      return NextResponse.json({ error: 'Forbidden: Invalid request origin.' }, { status: 403 });
    }

    const userEmail = await getAuthenticatedUserEmail(request);
    if (!userEmail) {
      return NextResponse.json({ error: 'Unauthorized: Session required.' }, { status: 401 });
    }

    const body = await request.json();
    if (!body || !body.id) {
      return NextResponse.json({ error: 'Application ID is required.' }, { status: 400 });
    }

    const updatePayload: Record<string, string> = {};
    if (body.status !== undefined) updatePayload.status = sanitizeInput(String(body.status));
    if (body.notes !== undefined) updatePayload.notes = sanitizeInput(String(body.notes));

    const { error } = await supabase
      .from('applications')
      .update(updatePayload)
      .eq('id', sanitizeInput(String(body.id)))
      .eq('user_email', userEmail); // Guaranteed ownership boundary

    if (error) {
      return NextResponse.json({ error: error.message, success: false }, { status: 500 });
    }

    return NextResponse.json({ success: true, updated: updatePayload });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'Server error', success: false }, { status: 500 });
  }
}

// -----------------------------------------------------------------------------
// DELETE /api/applications - Remove an application record owned by the caller
// -----------------------------------------------------------------------------
export async function DELETE(request: Request) {
  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0] || '127.0.0.1';
    const rateCheck = checkRateLimit(`apps-del:${ip}`, RATE_LIMIT_PROFILES.api);
    if (!rateCheck.success) {
      return NextResponse.json(
        { error: 'Rate limit exceeded. Too many requests.' },
        { status: 429, headers: { 'Retry-After': String(rateCheck.retryAfterSeconds) } }
      );
    }

    if (!validateOrigin(request)) {
      return NextResponse.json({ error: 'Forbidden: Invalid request origin.' }, { status: 403 });
    }

    const userEmail = await getAuthenticatedUserEmail(request);
    if (!userEmail) {
      return NextResponse.json({ error: 'Unauthorized: Session required.' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const appId = searchParams.get('id');
    if (!appId) {
      return NextResponse.json({ error: 'Application ID is required.' }, { status: 400 });
    }

    const { error } = await supabase
      .from('applications')
      .delete()
      .eq('id', sanitizeInput(appId))
      .eq('user_email', userEmail); // Strictly owner-scoped deletion

    if (error) {
      return NextResponse.json({ error: error.message, success: false }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'Server error', success: false }, { status: 500 });
  }
}
