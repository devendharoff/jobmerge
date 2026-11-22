import { NextResponse } from 'next/server';
import { verifyAdminRequest } from '@/src/lib/adminAuth';
import { pruneDemoAndTestUsers } from '@/services/adminStore';
import fs from 'fs';
import path from 'path';

export const dynamic = 'force-dynamic';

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

    return NextResponse.json({ 
      success: true, 
      message: `Cleaned ${pruneResult.removedCount} test/demo records from candidate database.`,
      pruneResult 
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
