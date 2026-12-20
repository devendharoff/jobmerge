import { NextResponse } from 'next/server';
import { requireAdmin, getAdminSupabase, logAdminAction } from '@/src/lib/adminAuth';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  const auth = await requireAdmin(req);
  if (!auth.ok) {
    return NextResponse.json({ success: false, error: auth.error }, { status: auth.status });
  }

  const supabase = getAdminSupabase();

  try {
    const body = await req.json();
    const { email, status, reason } = body;

    if (!email || !status) {
      return NextResponse.json({ error: 'Email and status are required' }, { status: 400 });
    }

    if (supabase) {
      try {
        await supabase
          .from('profiles')
          .update({
            status,
            status_reason: reason || `Admin set status to ${status}`,
            updated_by: auth.email,
            updated_at: new Date().toISOString()
          })
          .eq('email', email.toLowerCase().trim());
      } catch (err: any) {
        console.warn('[Admin Status API] Supabase update warning:', err.message);
      }
      await logAdminAction({
        adminEmail: auth.email,
        targetUserEmail: email.toLowerCase().trim(),
        action: status === 'active' ? 'unblock_user' : status === 'suspended' ? 'suspend_user' : 'block_user',
        newState: { status },
        reason,
      });
    }

    return NextResponse.json({ success: true, email, status });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
