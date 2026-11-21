import { NextResponse } from 'next/server';
import { verifyAdminRequest } from '@/src/lib/adminAuth';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  if (!verifyAdminRequest(req)) {
    return NextResponse.json({ success: false, error: 'Unauthorized: Administrator access token required.' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { email, usageType } = body;

    return NextResponse.json({ success: true, email, usageType, reset: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
