import { NextResponse } from 'next/server';
import { requireAdmin, getAdminSupabase, logAdminAction } from '@/src/lib/adminAuth';
import { setUserPlan } from '@/services/adminStore';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  const auth = await requireAdmin(req);
  if (!auth.ok) {
    return NextResponse.json({ success: false, error: auth.error }, { status: auth.status });
  }

  const supabase = getAdminSupabase();

  try {
    const { email, newPlan, reason } = await req.json();
    if (!email || !newPlan) {
      return NextResponse.json({ error: 'Missing email or newPlan parameter.' }, { status: 400 });
    }

    const updated = setUserPlan(email, newPlan, auth.email, reason);

    if (supabase) {
      try {
        await supabase
          .from('profiles')
          .update({ plan: newPlan, updated_by: auth.email, updated_at: new Date().toISOString() })
          .eq('email', email);
      } catch (sbErr) {
        console.warn('Supabase profile plan update warning:', sbErr);
      }
      await logAdminAction({
        adminEmail: auth.email,
        targetUserEmail: email,
        action: newPlan === 'Free' ? 'demote_plan' : 'promote_plan',
        newState: { plan: newPlan },
        reason,
      });
    }

    return NextResponse.json({
      success: true,
      message: `User ${email} plan updated to ${newPlan}.`,
      governance: updated
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
