import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { createClient } from '@supabase/supabase-js';
import { auth } from '@clerk/nextjs/server';
import { requireAdmin } from '@/src/lib/adminAuth';
import { isValidEmail, sanitizeInput } from '@/src/utils/security';

export const dynamic = 'force-dynamic';

const DATA_FILE = path.join(process.cwd(), 'data', 'autoapply_early_access.json');

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || '';
const supabase = (SUPABASE_URL && SUPABASE_KEY) ? createClient(SUPABASE_URL, SUPABASE_KEY) : null;

interface EarlyAccessRecord {
  id: string;
  name: string;
  email: string;
  targetRole: string;
  purpose: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  approvedAt?: string;
}

function readData(): { requests: EarlyAccessRecord[] } {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      return { requests: [] };
    }
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('[EarlyAccess] Error reading data file:', err);
    return { requests: [] };
  }
}

function writeData(data: { requests: EarlyAccessRecord[] }) {
  try {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.error('[EarlyAccess] Error saving data file:', err);
  }
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const email = searchParams.get('email');
    const getAll = searchParams.get('all') === 'true';

    const data = readData();

    if (getAll || !email) {
      if (!(await requireAdmin(req)).ok) {
        return NextResponse.json(
          { success: false, error: 'Unauthorized: Administrator access token required.' },
          { status: 401 }
        );
      }
      // Merge with Supabase autoapply_early_access table and profiles
      if (supabase) {
        try {
          const { data: eaRecords } = await supabase
            .from('autoapply_early_access')
            .select('*');
          if (eaRecords) {
            for (const rec of eaRecords) {
              const normEmail = rec.email.toLowerCase();
              const idx = data.requests.findIndex(r => r.email.toLowerCase() === normEmail);
              const formatted: EarlyAccessRecord = {
                id: rec.id,
                name: rec.name,
                email: normEmail,
                targetRole: rec.target_role || 'Software Professional',
                purpose: rec.purpose || '',
                status: rec.status,
                createdAt: rec.created_at,
                approvedAt: rec.reviewed_at || undefined
              };
              if (idx >= 0) {
                data.requests[idx] = { ...data.requests[idx], ...formatted };
              } else {
                data.requests.push(formatted);
              }
            }
          }
        } catch (_) {}

        try {
          const { data: dbProfiles } = await supabase
            .from('profiles')
            .select('email, name, role, quota_overrides, updated_at');
          
          if (dbProfiles) {
            for (const p of dbProfiles) {
              const ea = p.quota_overrides?.autoapply_early_access;
              if (ea && ea.status) {
                const normEmail = p.email.toLowerCase();
                const exists = data.requests.some(r => r.email.toLowerCase() === normEmail);
                if (!exists) {
                  data.requests.push({
                    id: `sb_${normEmail}`,
                    name: p.name || ea.name || 'Candidate',
                    email: normEmail,
                    targetRole: ea.targetRole || p.role || 'Software Professional',
                    purpose: ea.purpose || 'Auto-Apply early access request',
                    status: ea.status,
                    createdAt: ea.requestedAt || p.updated_at || new Date().toISOString(),
                    approvedAt: ea.approvedAt
                  });
                }
              }
            }
          }
        } catch (sbErr) {
          console.warn('[EarlyAccess] Supabase query warning:', sbErr);
        }
      }

      return NextResponse.json({ success: true, requests: data.requests });
    }

    if (email) {
      if (!isValidEmail(email)) {
        return NextResponse.json({ success: false, error: 'Valid email is required.' }, { status: 400 });
      }
      const isAdmin = (await requireAdmin(req)).ok;
      let isAuthedUser = false;
      try {
        const session = await auth();
        if (session?.userId) isAuthedUser = true;
      } catch (_) {}
      if (!isAdmin && !isAuthedUser) {
        return NextResponse.json({ success: false, error: 'Unauthorized: Valid session required.' }, { status: 401 });
      }
      const normalizedEmail = email.trim().toLowerCase();
      let match = data.requests.find(r => r.email.trim().toLowerCase() === normalizedEmail);

      // Check Supabase profiles for real-time status
      if (supabase) {
        try {
          const { data: dbProfile } = await supabase
            .from('profiles')
            .select('email, name, role, quota_overrides')
            .eq('email', normalizedEmail)
            .maybeSingle();

          const ea = dbProfile?.quota_overrides?.autoapply_early_access;
          if (ea && ea.status) {
            match = {
              id: match?.id || `sb_${normalizedEmail}`,
              name: dbProfile.name || ea.name || match?.name || 'Candidate',
              email: normalizedEmail,
              targetRole: ea.targetRole || dbProfile.role || match?.targetRole || 'Software Professional',
              purpose: ea.purpose || match?.purpose || 'Auto-Apply Early Access',
              status: ea.status,
              createdAt: ea.requestedAt || match?.createdAt || new Date().toISOString(),
              approvedAt: ea.approvedAt || match?.approvedAt
            };
          }
        } catch (_) {}
      }

      if (match) {
        return NextResponse.json({
          success: true,
          status: match.status,
          request: match
        });
      }
      return NextResponse.json({
        success: true,
        status: 'none'
      });
    }

    return NextResponse.json({ success: true, requests: data.requests });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Internal error' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { action, name, email, targetRole, purpose, requestId, status } = body;
    const data = readData();

    // 1. Submit Request for Early Access
    if (action === 'request') {
      if (!isValidEmail(email)) {
        return NextResponse.json({ error: 'Valid email is required' }, { status: 400 });
      }

      const normalizedEmail = email.trim().toLowerCase();
      const existingIdx = data.requests.findIndex(r => r.email.trim().toLowerCase() === normalizedEmail);

      // Prevent unauthenticated callers from overwriting an existing applicant's record (T-003)
      if (existingIdx >= 0) {
        const isAdmin = (await requireAdmin(req)).ok;
        let isAuthedOwner = false;
        try {
          const session = await auth();
          if (session?.userId) isAuthedOwner = true;
        } catch (_) {}
        if (!isAdmin && !isAuthedOwner) {
          return NextResponse.json(
            { error: 'An early access request for this email already exists.' },
            { status: 409 }
          );
        }
      }

      const newRecord: EarlyAccessRecord = {
        id: existingIdx >= 0 ? data.requests[existingIdx].id : `req_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        name: sanitizeInput(name)?.slice(0, 120) || 'Candidate',
        email: normalizedEmail,
        targetRole: sanitizeInput(targetRole)?.slice(0, 120) || 'Software Professional',
        purpose: sanitizeInput(purpose)?.slice(0, 500) || 'Automated job search with tailored ATS resumes.',
        status: existingIdx >= 0 ? data.requests[existingIdx].status : 'pending',
        createdAt: existingIdx >= 0 ? data.requests[existingIdx].createdAt : new Date().toISOString()
      };

      if (existingIdx >= 0) {
        data.requests[existingIdx] = newRecord;
      } else {
        data.requests.unshift(newRecord);
      }

      writeData(data);

      // Two-Way Sync to Supabase Profiles & autoapply_early_access
      if (supabase) {
        try {
          // Upsert to dedicated autoapply_early_access table
          await supabase.from('autoapply_early_access').upsert({
            id: newRecord.id,
            email: normalizedEmail,
            name: newRecord.name,
            target_role: newRecord.targetRole,
            purpose: newRecord.purpose,
            status: newRecord.status,
            created_at: newRecord.createdAt
          }, { onConflict: 'email' });

          const { data: existingProfile } = await supabase
            .from('profiles')
            .select('quota_overrides')
            .eq('email', normalizedEmail)
            .maybeSingle();

          const currentOverrides = existingProfile?.quota_overrides || {};
          await supabase.from('profiles').upsert({
            email: normalizedEmail,
            name: newRecord.name,
            role: newRecord.targetRole,
            quota_overrides: {
              ...currentOverrides,
              autoapply_early_access: {
                status: newRecord.status,
                name: newRecord.name,
                targetRole: newRecord.targetRole,
                purpose: newRecord.purpose,
                requestedAt: newRecord.createdAt
              }
            },
            updated_at: new Date().toISOString()
          }, { onConflict: 'email' });
        } catch (sbErr) {
          console.warn('[EarlyAccess] Supabase sync warning:', sbErr);
        }
      }

      return NextResponse.json({
        success: true,
        status: newRecord.status,
        message: 'Early access request submitted successfully. Admin review in progress.',
        request: newRecord
      });
    }

    // 2. Admin Action: Approve / Reject
    if (action === 'approve' || action === 'reject') {
      if (!(await requireAdmin(req)).ok) {
        return NextResponse.json(
          { success: false, error: 'Unauthorized: Administrator access token required.' },
          { status: 401 }
        );
      }
      if (!requestId) {
        return NextResponse.json({ error: 'requestId is required' }, { status: 400 });
      }

      const record = data.requests.find(r => r.id === requestId);
      if (!record) {
        return NextResponse.json({ error: 'Request not found' }, { status: 404 });
      }

      record.status = action === 'approve' ? 'approved' : 'rejected';
      if (action === 'approve') {
        record.approvedAt = new Date().toISOString();
      }

      writeData(data);

      // Two-Way Sync to Supabase Profiles & autoapply_early_access
      if (supabase) {
        try {
          const targetEmail = record.email.trim().toLowerCase();

          await supabase.from('autoapply_early_access').update({
            status: record.status,
            reviewed_at: record.approvedAt || new Date().toISOString()
          }).eq('email', targetEmail);

          const { data: existingProfile } = await supabase
            .from('profiles')
            .select('quota_overrides')
            .eq('email', targetEmail)
            .maybeSingle();

          const currentOverrides = existingProfile?.quota_overrides || {};
          const currentEa = currentOverrides.autoapply_early_access || {};
          await supabase.from('profiles').update({
            quota_overrides: {
              ...currentOverrides,
              autoapply_early_access: {
                ...currentEa,
                status: record.status,
                approvedAt: record.approvedAt || null,
                updatedAt: new Date().toISOString()
              }
            },
            updated_at: new Date().toISOString()
          }).eq('email', targetEmail);
        } catch (sbErr) {
          console.warn('[EarlyAccess] Supabase status update warning:', sbErr);
        }
      }

      return NextResponse.json({
        success: true,
        updated: record
      });
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Internal error' }, { status: 500 });
  }
}
