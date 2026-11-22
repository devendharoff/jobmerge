import { NextResponse } from 'next/server';
import { verifyAdminRequest } from '@/src/lib/adminAuth';
import { setUserPlan } from '@/services/adminStore';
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
    const { email, newPlan, reason, adminEmail } = await req.json();
    if (!email || !newPlan) {
      return NextResponse.json({ error: 'Missing email or newPlan parameter.' }, { status: 400 });
    }

    const updated = setUserPlan(email, newPlan, adminEmail || 'avasarama04@gmail.com', reason);

    if (supabase) {
      try {
        await supabase
          .from('profiles')
          .update({ plan: newPlan, updated_at: new Date().toISOString() })
          .eq('email', email);
      } catch (sbErr) {
        console.warn('Supabase profile plan update warning:', sbErr);
      }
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
