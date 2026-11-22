import { NextResponse } from 'next/server';
import { verifyAdminRequest } from '@/src/lib/adminAuth';
import { deleteAdminNote } from '@/services/adminStore';
import { createClient } from '@supabase/supabase-js';

export const dynamic = 'force-dynamic';

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || '';
const supabase = (SUPABASE_URL && SUPABASE_KEY) ? createClient(SUPABASE_URL, SUPABASE_KEY) : null;

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!verifyAdminRequest(req)) {
    return NextResponse.json({ success: false, error: 'Unauthorized: Admin token required.' }, { status: 401 });
  }

  try {
    const { id } = await params;

    // Delete from Supabase if available
    if (supabase) {
      try {
        await supabase.from('admin_notes').delete().eq('id', id);
      } catch (sbErr: any) {
        console.warn('[Admin Notes API] Supabase delete warning:', sbErr.message);
      }
    }

    const deleted = deleteAdminNote(id);
    return NextResponse.json({ success: true, deleted });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
