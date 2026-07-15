import { NextRequest } from 'next/server';

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  const email = typeof body?.email === 'string' ? body.email : '';
  const password = typeof body?.password === 'string' ? body.password : '';

  if (!email || !password) {
    return Response.json({ error: 'Email and password are required.' }, { status: 400 });
  }

  return Response.json({
    ok: true,
    token: 'demo-token',
    user: {
      id: 'demo-user',
      email,
      role: 'ADMIN'
    }
  });
}
