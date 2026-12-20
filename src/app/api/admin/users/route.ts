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
    let users: any[] = [];

    if (supabase) {
      try {
        const { data: profiles, error } = await supabase
          .from('profiles')
          .select('*')
          .order('updated_at', { ascending: false });

        if (!error && profiles) {
          users = profiles.map((p: any) => ({
            id: p.email,
            name: p.name || 'Candidate',
            email: p.email,
            avatarUrl: p.avatar_url || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(p.name || p.email)}`,
            role: p.role || 'Software Engineer',
            phone: p.phone || '',
            location: p.location || 'India',
            skills: Array.isArray(p.skills) ? p.skills : ['JavaScript', 'React'],
            experienceYears: p.experience_years || 2,
            desiredSalary: p.desired_salary || '₹18L PA',
            profileCompleteness: p.profile_completeness || 70,
            plan: p.plan || 'Free',
            status: p.status || 'active',
            statusReason: p.status_reason || null,
            joinedDate: p.created_at ? new Date(p.created_at).toISOString().split('T')[0] : '2026-01-15',
            atsScansUsed: 0,
            autoAppliesUsed: 0,
            applicationsCount: 0,
            resumesCount: 1,
            autoApplyStatus: 'Idle',
            lastActive: p.updated_at ? new Date(p.updated_at).toLocaleDateString() : 'Today'
          }));

          // Filter out synthetic test and demo accounts
          users = users.filter((u: any) => {
            const e = (u.email || '').toLowerCase();
            return !e.includes('candidate.test.') && !e.includes('example.com') && !e.startsWith('test_');
          });
        }
      } catch (err: any) {
        console.warn('[Admin Users API] Supabase query warning:', err.message);
      }
    }

    return NextResponse.json(users);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
