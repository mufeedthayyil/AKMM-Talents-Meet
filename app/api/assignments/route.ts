import { NextRequest } from 'next/server';

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  const studentId = typeof body?.studentId === 'string' ? body.studentId : '';
  const programmeId = typeof body?.programmeId === 'string' ? body.programmeId : '';

  if (!studentId || !programmeId) {
    return Response.json({ error: 'Invalid assignment request.' }, { status: 400 });
  }

  return Response.json({ ok: true, message: 'Assignment recorded.' });
}
