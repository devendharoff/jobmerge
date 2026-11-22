import { NextResponse } from 'next/server';
import { verifyAdminRequest } from '@/src/lib/adminAuth';
import { deleteAdminNote } from '@/services/adminStore';

export const dynamic = 'force-dynamic';

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!verifyAdminRequest(req)) {
    return NextResponse.json({ success: false, error: 'Unauthorized: Admin token required.' }, { status: 401 });
  }

  try {
    const { id } = await params;
    const deleted = deleteAdminNote(id);
    return NextResponse.json({ success: deleted });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
