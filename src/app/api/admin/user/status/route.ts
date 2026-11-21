import { NextResponse } from 'next/server';
import { verifyAdminRequest } from '@/src/lib/adminAuth';
import { createClient } from '@supabase/supabase-js';

export const dynamic = 'force-dynamic';

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || '';
const supabase = (SUPABASE_URL && SUPABASE_KEY) ? createClient(SUPABASE_URL, SUPABASE_KEY) : null;

export async function POST(req: Request) {
  if (!verifyAdminRequest(req)) {
    return NextResponse.json({ success: false, error: 'Unauthorized: Administrator access token required.' }, { status: 401 });
  }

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
            updated_at: new Date().toISOString()
          })
          .eq('email', email.toLowerCase().trim());
      } catch (err: any) {
        console.warn('[Admin Status API] Supabase update warning:', err.message);
      }
    }

    return NextResponse.json({ success: true, email, status });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
