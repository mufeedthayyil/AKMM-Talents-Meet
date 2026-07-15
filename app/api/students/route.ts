import { NextRequest } from 'next/server';

export async function GET() {
  return Response.json({
    data: [
      {
        id: 'student-1',
        uid: 'UID-001',
        name: 'Amina Yusuf',
        gender: 'Female',
        category: 'Junior',
        team_id: 'team-1',
        photo_url: null
      }
    ]
  });
}

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const name = formData.get('name');

  if (!name) {
    return Response.json({ error: 'Name is required.' }, { status: 400 });
  }

  return Response.json({ ok: true, message: 'Student created.' });
}
