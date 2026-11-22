import { NextResponse } from 'next/server';
import { verifyAdminRequest } from '@/src/lib/adminAuth';
import { getAdminNotes, addAdminNote } from '@/services/adminStore';
import { createClient } from '@supabase/supabase-js';

export const dynamic = 'force-dynamic';

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || '';
const supabase = (SUPABASE_URL && SUPABASE_KEY) ? createClient(SUPABASE_URL, SUPABASE_KEY) : null;

export async function GET(req: Request) {
  if (!verifyAdminRequest(req)) {
    return NextResponse.json({ success: false, error: 'Unauthorized: Admin token required.' }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const email = searchParams.get('email') || undefined;

    if (supabase) {
      try {
        let query = supabase.from('admin_notes').select('*').order('created_at', { ascending: false });
        if (email) {
          query = query.eq('target_user_email', email.toLowerCase().trim());
        }
        const { data, error } = await query;
        if (!error && data) {
          const mapped = data.map((n: any) => ({
            id: n.id,
            targetUserEmail: n.target_user_email,
            adminEmail: n.admin_email,
            category: n.category,
            note: n.note,
            createdAt: n.created_at
          }));
          return NextResponse.json(mapped);
        }
      } catch (sbErr: any) {
        console.warn('[Admin Notes API] Supabase query warning, falling back to local store:', sbErr.message);
      }
    }

    const notes = getAdminNotes(email);
    return NextResponse.json(notes);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  if (!verifyAdminRequest(req)) {
    return NextResponse.json({ success: false, error: 'Unauthorized: Admin token required.' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { targetUserEmail, category, note, adminEmail } = body;
    if (!targetUserEmail || !note) {
      return NextResponse.json({ error: 'targetUserEmail and note text are required.' }, { status: 400 });
    }

    const normalizedEmail = targetUserEmail.toLowerCase().trim();
    const noteCategory = category || 'General';
    const authorEmail = adminEmail || 'avasarama04@gmail.com';

    // Persist to Supabase if available
    let createdId: string | undefined;
    let createdAt: string = new Date().toISOString();

    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('admin_notes')
          .insert({
            target_user_email: normalizedEmail,
            admin_email: authorEmail,
            category: noteCategory,
            note
          })
          .select()
          .single();

        if (!error && data) {
          createdId = data.id;
          createdAt = data.created_at;
        }
      } catch (sbErr: any) {
        console.warn('[Admin Notes API] Supabase insert warning:', sbErr.message);
      }
    }

    // Always keep local in-memory store synchronized as fallback
    const localCreated = addAdminNote({
      targetUserEmail: normalizedEmail,
      category: noteCategory,
      note,
      adminEmail: authorEmail
    });

    const noteResult = createdId ? {
      id: createdId,
      targetUserEmail: normalizedEmail,
      adminEmail: authorEmail,
      category: noteCategory,
      note,
      createdAt
    } : localCreated;

    return NextResponse.json({ success: true, note: noteResult });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
