import { NextResponse } from 'next/server';
import { z } from 'zod';
import { ADMIN_ACCOUNT, DEMO_ACCOUNT, hashValue, normalizeAnswer } from '@/lib/accounts';

const schema = z.object({
  identifier: z.string().min(3).max(160).optional(),
  email: z.string().min(3).max(160).optional(),
  phone: z.string().min(3).max(160).optional(),
  password: z.string().min(1).max(200),
  securityAnswer: z.string().min(1).max(160),
  portal: z.enum(['public', 'admin']).optional().default('public'),
});

const attempts = new Map<string, { count: number; reset: number }>();

function rateLimited(key: string) {
  const now = Date.now();
  const entry = attempts.get(key);
  if (!entry || entry.reset < now) {
    attempts.set(key, { count: 1, reset: now + 10 * 60 * 1000 });
    return false;
  }
  entry.count += 1;
  return entry.count > 20;
}

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'local';
  if (rateLimited(ip)) {
    return NextResponse.json({ success: false, message: 'Too many attempts. Please wait a few minutes.' }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, message: 'Invalid request.' }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ success: false, message: 'Please check your details.' }, { status: 400 });
  }

  const identifier = (parsed.data.identifier ?? parsed.data.email ?? parsed.data.phone ?? '').trim().toLowerCase();
  const accounts = [DEMO_ACCOUNT, ADMIN_ACCOUNT];
  const user = accounts.find(
    (account) => account.username.toLowerCase() === identifier || account.phone.toLowerCase() === identifier,
  );

  if (!user) {
    return NextResponse.json({ success: false, message: 'No account matches that username or phone number.' }, { status: 401 });
  }

  const [passwordHash, answerHash] = await Promise.all([
    hashValue(parsed.data.password),
    hashValue(normalizeAnswer(parsed.data.securityAnswer)),
  ]);
  if (passwordHash !== user.passwordHash || answerHash !== user.securityAnswerHash) {
    return NextResponse.json({ success: false, message: 'Your password or security answer is incorrect.' }, { status: 401 });
  }

  if (parsed.data.portal === 'admin' && user.role !== 'admin') {
    return NextResponse.json({ success: false, message: 'This account cannot access the admin portal.' }, { status: 403 });
  }
  if (parsed.data.portal === 'public' && user.role === 'admin') {
    return NextResponse.json({ success: false, message: 'Please use the admin portal for this account.' }, { status: 403 });
  }

  return NextResponse.json({
    success: true,
    data: {
      user: {
        id: user.id,
        name: user.fullName,
        username: user.username,
        phone: user.phone,
        role: user.role,
      },
    },
  });
}
