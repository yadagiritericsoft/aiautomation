import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const { status } = await req.json();
    if (!['pending', 'pass', 'fail', 'blocked'].includes(status)) {
      return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
    }
    const db = getDb();
    db.prepare('UPDATE test_cases SET status = ?, reason = NULL WHERE id = ?').run(status, id);
    return NextResponse.json({ updated: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to update status' }, { status: 500 });
  }
}
