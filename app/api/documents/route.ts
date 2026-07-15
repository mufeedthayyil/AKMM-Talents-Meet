import { NextRequest } from 'next/server';

export async function GET() {
  return Response.json({ data: [] });
}

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const file = formData.get('file');

  if (!file || !(file instanceof File)) {
    return Response.json({ error: 'A file upload is required.' }, { status: 400 });
  }

  return Response.json({ ok: true, message: 'Document uploaded.' });
}
