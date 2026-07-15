import { NextRequest } from 'next/server';

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  return Response.json({ ok: true, message: 'Appeal submitted.', data: body });
}
