import { NextResponse } from 'next/server';
import { verifyAdminRequest } from '@/src/lib/adminAuth';
import { pruneDemoAndTestUsers } from '@/services/adminStore';
import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';

export const dynamic = 'force-dynamic';

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || '';
const supabase = (SUPABASE_URL && SUPABASE_KEY) ? createClient(SUPABASE_URL, SUPABASE_KEY) : null;

export async function POST(req: Request) {
  if (!verifyAdminRequest(req)) {
    return NextResponse.json({ success: false, error: 'Unauthorized: Admin token required.' }, { status: 401 });
  }

  try {
    const pruneResult = pruneDemoAndTestUsers();
    
    // Also clean early access json
    const earlyAccessPath = path.join(process.cwd(), 'data', 'autoapply_early_access.json');
    if (fs.existsSync(earlyAccessPath)) {
      try {
        const raw = fs.readFileSync(earlyAccessPath, 'utf8');
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.requests)) {
          parsed.requests = parsed.requests.filter((r: any) => 
            !r.id?.includes('demo') && 
            !r.email?.includes('example.com') && 
            !r.email?.includes('test')
          );
          fs.writeFileSync(earlyAccessPath, JSON.stringify(parsed, null, 2), 'utf8');
        }
      } catch (_) {}
    }

    // Clean demo records from Supabase tables
    if (supabase) {
      try {
        await supabase.from('autoapply_early_access').delete().like('email', '%test%');
        await supabase.from('autoapply_early_access').delete().like('email', '%example.com%');
        await supabase.from('admin_notes').delete().like('target_user_email', '%test%');
        await supabase.from('admin_notes').delete().like('target_user_email', '%example.com%');
      } catch (sbErr: any) {
        console.warn('[Cleanup Demo API] Supabase cleanup warning:', sbErr.message);
      }
    }

    return NextResponse.json({ 
      success: true, 
      message: `Cleaned ${pruneResult.removedCount} test/demo records from candidate database.`,
      pruneResult 
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
