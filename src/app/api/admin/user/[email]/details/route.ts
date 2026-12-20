import { NextResponse } from 'next/server';
import { requireAdmin, getAdminSupabase } from '@/src/lib/adminAuth';
import { getUserGovernance, getAuditLogs, getAdminNotes } from '@/services/adminStore';

export const dynamic = 'force-dynamic';

export async function GET(
  req: Request,
  { params }: { params: Promise<{ email: string }> }
) {
  const auth = await requireAdmin(req);
  if (!auth.ok) {
    return NextResponse.json({ success: false, error: auth.error }, { status: auth.status });
  }

  const supabase = getAdminSupabase();

  try {
    const { email: rawEmail } = await params;
    const email = decodeURIComponent(rawEmail).toLowerCase();
    const gov = getUserGovernance(email);

    let profile: any = {
      email,
      name: email.split('@')[0],
      role: 'Candidate',
      skills: [],
      experience_years: 0,
      desired_salary: 'Flexible',
      resume_text: ''
    };

    if (supabase) {
      try {
        const { data } = await supabase
          .from('profiles')
          .select('*')
          .eq('email', email)
          .maybeSingle();

        if (data) {
          profile = data;
        }
      } catch (_) {}
    }

    let applications: any[] = [];
    if (supabase) {
      try {
        const { data } = await supabase
          .from('applications')
          .select('*')
          .eq('user_email', email)
          .order('applied_date', { ascending: false });

        if (data) applications = data;
      } catch (_) {}
    }

    let resumes: any[] = [];
    if (supabase) {
      try {
        const { data } = await supabase
          .from('resumes')
          .select('id, title, template_id, file_name, created_at, updated_at')
          .eq('user_email', email)
          .order('created_at', { ascending: false });

        if (data) resumes = data;
      } catch (_) {}
    }

    const auditLogs = getAuditLogs(email);
    const notes = getAdminNotes(email);

    return NextResponse.json({
      profile,
      governance: gov,
      applications,
      resumes,
      auditLogs,
      notes
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
