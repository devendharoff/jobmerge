import { NextResponse } from 'next/server';
import { verifyAdminRequest } from '@/src/lib/adminAuth';
import { getUserGovernance, getAuditLogs, getAdminNotes } from '@/services/adminStore';
import { createClient } from '@supabase/supabase-js';

export const dynamic = 'force-dynamic';

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || '';
const supabase = (SUPABASE_URL && SUPABASE_KEY) ? createClient(SUPABASE_URL, SUPABASE_KEY) : null;

export async function GET(
  req: Request,
  { params }: { params: Promise<{ email: string }> }
) {
  if (!verifyAdminRequest(req)) {
    return NextResponse.json({ success: false, error: 'Unauthorized: Administrator access token required.' }, { status: 401 });
  }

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
