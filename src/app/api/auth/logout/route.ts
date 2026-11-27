import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { SESSION_COOKIE, destroySession, getSession } from '@/lib/auth';

export async function POST() {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) destroySession(token);
  jar.delete(SESSION_COOKIE);
  return NextResponse.json({ success: true });
}

export async function GET() {
  const user = await getSession();
  return NextResponse.json({ success: true, data: { user } });
}
