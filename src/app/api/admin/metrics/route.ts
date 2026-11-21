import { NextResponse } from 'next/server';
import { verifyAdminRequest } from '@/src/lib/adminAuth';
import { createClient } from '@supabase/supabase-js';

export const dynamic = 'force-dynamic';

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || '';
const supabase = (SUPABASE_URL && SUPABASE_KEY) ? createClient(SUPABASE_URL, SUPABASE_KEY) : null;

export async function GET(req: Request) {
  if (!verifyAdminRequest(req)) {
    return NextResponse.json({ success: false, error: 'Unauthorized: Administrator access token required.' }, { status: 401 });
  }

  try {
    let totalUsers = 0;
    let totalApplications = 0;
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
        const { count: aCount } = await supabase.from('applications').select('*', { count: 'exact', head: true });
        totalApplications = aCount || 0;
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
