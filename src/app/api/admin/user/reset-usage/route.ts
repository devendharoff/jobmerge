import { NextResponse } from 'next/server';
import { requireAdmin, logAdminAction } from '@/src/lib/adminAuth';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  const auth = await requireAdmin(req);
  if (!auth.ok) {
    return NextResponse.json({ success: false, error: auth.error }, { status: auth.status });
  }

  try {
    const body = await req.json();
    const { email, usageType } = body;

    if (email) {
      await logAdminAction({
        adminEmail: auth.email,
        targetUserEmail: String(email).toLowerCase().trim(),
        action: 'reset_usage',
        newState: { usageType },
      });
    }

    return NextResponse.json({ success: true, email, usageType, reset: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
