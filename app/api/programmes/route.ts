import { NextRequest } from 'next/server';

export async function GET() {
  return Response.json({ data: [] });
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  return Response.json({ ok: true, data: body });
}
