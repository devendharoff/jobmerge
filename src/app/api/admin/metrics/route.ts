import { NextResponse } from 'next/server';
import { requireAdmin, getAdminSupabase } from '@/src/lib/adminAuth';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const auth = await requireAdmin(req);
  if (!auth.ok) {
    return NextResponse.json({ success: false, error: auth.error }, { status: auth.status });
  }

  const supabase = getAdminSupabase();

  try {
    let totalUsers = 0;
    const totalApplications = 0;
    let totalResumes = 0;
    let proCount = 0;
    let vipCount = 0;
    let blockedCount = 0;

    if (supabase) {
      try {
        const { count: uCount } = await supabase.from('profiles').select('*', { count: 'exact', head: true });
        totalUsers = uCount || 0;
      } catch (_) {}

      try {
        const { count: rCount } = await supabase.from('resumes').select('*', { count: 'exact', head: true });
        totalResumes = rCount || 0;
      } catch (_) {}

      try {
        const { data: profiles } = await supabase.from('profiles').select('plan, status');
        if (profiles) {
          profiles.forEach(p => {
            if (p.plan === 'Pro') proCount++;
            if (p.plan === 'VIP') vipCount++;
            if (p.status === 'blocked' || p.status === 'suspended') blockedCount++;
          });
        }
      } catch (_) {}
    }

    const freeCount = Math.max(0, totalUsers - (proCount + vipCount));
    const paidSubscribers = proCount + vipCount;
    const estimatedMRR = (proCount * 499) + (vipCount * 1499);

    return NextResponse.json({
      totalUsers,
      freeCount,
      proCount,
      vipCount,
      paidSubscribers,
      blockedCount,
      totalApplications,
      totalResumes,
      totalScans: 0,
      totalAutoApplies: 0,
      estimatedMRR,
      conversionRate: totalUsers > 0 ? ((paidSubscribers / totalUsers) * 100).toFixed(1) + '%' : '0%'
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
