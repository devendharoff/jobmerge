import { NextResponse } from 'next/server';
import { supabase } from '@/src/supabaseClient';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get('email');
    if (!email) {
      return NextResponse.json({ applications: [] });
    }

    const { data, error } = await supabase
      .from('applications')
      .select('*')
      .eq('user_email', email)
      .order('applied_date', { ascending: false });

    if (error) {
      return NextResponse.json({ applications: [] });
    }

    return NextResponse.json({ applications: data || [] });
  } catch {
    return NextResponse.json({ applications: [] });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body || !body.userEmail) {
      return NextResponse.json({ error: 'Missing user email' }, { status: 400 });
    }

    const newAppRecord = {
      id: body.id || `app-${Date.now()}`,
      user_email: body.userEmail,
      job_id: body.jobId || body.id || `manual-${Date.now()}`,
      job_title: body.jobTitle || 'Application',
      company: body.company || 'Company',
      applied_date: body.appliedDate || new Date().toISOString().split('T')[0],
      status: body.status || 'Applied',
      notes: body.notes || '',
      platform: body.platform || 'Direct',
      logo_url: body.logoUrl || ''
    };

    const { error } = await supabase.from('applications').insert([newAppRecord]);
    if (error) {
      return NextResponse.json({ error: error.message, success: false }, { status: 500 });
    }

    return NextResponse.json({ success: true, application: newAppRecord });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'Server error', success: false }, { status: 500 });
  }
}
