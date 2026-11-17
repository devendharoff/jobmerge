import { NextResponse } from 'next/server';
import { supabase } from '@/src/supabaseClient';
import { sanitizeInput, isValidEmail } from '@/src/utils/security';
import { checkRateLimit, RATE_LIMIT_PROFILES } from '@/src/utils/rateLimiter';

export async function GET(request: Request) {
  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0] || '127.0.0.1';
    const rateCheck = checkRateLimit(`apps-get:${ip}`, RATE_LIMIT_PROFILES.api);
    if (!rateCheck.success) {
      return NextResponse.json(
        { error: 'Rate limit exceeded. Too many requests.' },
        { status: 429, headers: { 'Retry-After': String(rateCheck.retryAfterSeconds) } }
      );
    }

    const { searchParams } = new URL(request.url);
    const email = searchParams.get('email');
    if (!email || !isValidEmail(email)) {
      return NextResponse.json({ applications: [] });
    }

    const { data, error } = await supabase
      .from('applications')
      .select('*')
      .eq('user_email', email.toLowerCase().trim())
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
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0] || '127.0.0.1';
    const rateCheck = checkRateLimit(`apps-post:${ip}`, RATE_LIMIT_PROFILES.api);
    if (!rateCheck.success) {
      return NextResponse.json(
        { error: 'Rate limit exceeded. Too many requests.' },
        { status: 429, headers: { 'Retry-After': String(rateCheck.retryAfterSeconds) } }
      );
    }

    const body = await request.json();
    if (!body || !body.userEmail || !isValidEmail(body.userEmail)) {
      return NextResponse.json({ error: 'Valid user email is required' }, { status: 400 });
    }

    const newAppRecord = {
      id: body.id ? sanitizeInput(body.id) : `app-${Date.now()}`,
      user_email: body.userEmail.toLowerCase().trim(),
      job_id: body.jobId ? sanitizeInput(body.jobId) : `manual-${Date.now()}`,
      job_title: sanitizeInput(body.jobTitle || 'Application'),
      company: sanitizeInput(body.company || 'Company'),
      applied_date: body.appliedDate || new Date().toISOString().split('T')[0],
      status: sanitizeInput(body.status || 'Applied'),
      notes: sanitizeInput(body.notes || ''),
      platform: sanitizeInput(body.platform || 'Direct'),
      logo_url: body.logoUrl ? sanitizeInput(body.logoUrl) : ''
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
