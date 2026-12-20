import { NextResponse } from 'next/server';
import { requireAdmin, getAdminSupabase } from '@/src/lib/adminAuth';
import { deleteAdminNote } from '@/services/adminStore';

export const dynamic = 'force-dynamic';

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin(req);
  if (!auth.ok) {
    return NextResponse.json({ success: false, error: auth.error }, { status: auth.status });
  }

  const supabase = getAdminSupabase();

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
