import { NextResponse } from 'next/server';
import { verifyAdminRequest } from '@/src/lib/adminAuth';
import { getAdminNotes, addAdminNote, deleteAdminNote } from '@/services/adminStore';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  if (!verifyAdminRequest(req)) {
    return NextResponse.json({ success: false, error: 'Unauthorized: Admin token required.' }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const email = searchParams.get('email') || undefined;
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

    const created = addAdminNote({
      targetUserEmail,
      category: category || 'General',
      note,
      adminEmail: adminEmail || 'avasarama04@gmail.com'
    });

    return NextResponse.json({ success: true, note: created });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
