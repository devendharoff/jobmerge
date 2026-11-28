import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { getAdminCredentials, generateAdminToken } from '@/src/lib/adminAuth';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, password } = body;
    const creds = getAdminCredentials();
    if (!creds) {
      return NextResponse.json({ success: false, error: 'Admin authentication is not configured.' }, { status: 503 });
    }
    const { email: adminEmail, password: adminPass } = creds;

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

    return NextResponse.json({
      success: true,
      token,
      admin: {
        email: adminEmail,
        name: 'Super Admin',
        role: 'Platform Owner'
      }
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: 'Authentication service error.' }, { status: 500 });
  }
}
