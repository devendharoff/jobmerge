import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { currentUser } from '@clerk/nextjs/server';
import { getAdminCredentials, generateAdminToken } from '@/src/lib/adminAuth';
import { checkRateLimit, RATE_LIMIT_PROFILES } from '@/src/utils/rateLimiter';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  try {
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || '127.0.0.1';
    const rateCheck = checkRateLimit(`admin-login:${ip}`, RATE_LIMIT_PROFILES.auth);
    if (!rateCheck.success) {
      return NextResponse.json(
        {
          success: false,
          error: `Too many failed admin login attempts. Try again in ${rateCheck.retryAfterSeconds}s.`,
        },
        { status: 429, headers: { 'Retry-After': String(rateCheck.retryAfterSeconds) } }
      );
    }

    const creds = getAdminCredentials();
    if (!creds) {
      return NextResponse.json({ success: false, error: 'Admin authentication is not configured.' }, { status: 503 });
    }
    const { email: adminEmail, password: adminPass } = creds;

    // Require active Clerk session matching the owner's email or admin role
    const clerkUser = await currentUser();
    if (!clerkUser) {
      return NextResponse.json(
        { success: false, error: 'Access Denied: Sign in with your owner account first.' },
        { status: 401 }
      );
    }

    const clerkEmails = clerkUser.emailAddresses.map((e) => e.emailAddress.toLowerCase().trim());
    const hasAdminRole = clerkUser.publicMetadata?.role === 'admin';
    if (!hasAdminRole && !clerkEmails.includes(adminEmail)) {
      return NextResponse.json(
        { success: false, error: 'Access Denied: Your account does not have administrator privileges.' },
        { status: 403 }
      );
    }

    const body = await req.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json({ success: false, error: 'Email and password are required.' }, { status: 400 });
    }

    const inputEmail = String(email).toLowerCase().trim();
    const inputPass = String(password);

    if (inputEmail !== adminEmail) {
      return NextResponse.json({ success: false, error: 'Access Denied: Invalid administrator credentials.' }, { status: 401 });
    }

    const passBuffer = Buffer.from(inputPass);
    const expectedBuffer = Buffer.from(adminPass);

    if (passBuffer.length !== expectedBuffer.length || !crypto.timingSafeEqual(passBuffer, expectedBuffer)) {
      return NextResponse.json({ success: false, error: 'Access Denied: Invalid administrator credentials.' }, { status: 401 });
    }

    const token = generateAdminToken(adminEmail);

    const response = NextResponse.json({
      success: true,
      admin: {
        email: adminEmail,
        name: 'Super Admin',
        role: 'Platform Owner',
      },
    });

    response.cookies.set('jobmerge_admin_session', token, {
      httpOnly: true,
      sameSite: 'strict',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 24 * 60 * 60, // 24 hours
    });

    return response;
  } catch {
    return NextResponse.json({ success: false, error: 'Authentication service error.' }, { status: 500 });
  }
}
