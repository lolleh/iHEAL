'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Eye, EyeOff, LockKeyhole, Shield, UserRound } from 'lucide-react';
import { Toast } from '@/components/ui';
import { clearSession, currentRainboUser, ensureDefaultRainboAdmin, getRainboUsers, hashValue, logActivity, setSession } from '@/lib/rainbo/store';

export default function RainboStaffLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    ensureDefaultRainboAdmin().catch(() => undefined);
    const user = currentRainboUser();
    if (user) router.replace('/rainbo/staff/dashboard');
  }, [router]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      await ensureDefaultRainboAdmin();
      const users = getRainboUsers();
      const user = users.find((u) => u.username.toLowerCase() === username.trim().toLowerCase());
      if (!user) { setError('No staff account found for that username.'); return; }
      if (!user.active) { setError('This account is deactivated. Contact the Rainbo admin.'); return; }
      const passwordHash = await hashValue(password);
      if (passwordHash !== user.passwordHash) { setError('Incorrect password.'); return; }
      setSession(user.id);
      logActivity(user, 'login', 'session', user.id, 'Staff logged in');
      router.push('/rainbo/staff/dashboard');
    } catch {
      setError('Unable to sign in on this device.');
    } finally { setLoading(false); }
  }

  return (
    <div className="min-h-screen bg-[#f7f4fe] flex items-center justify-center px-5 py-10">
      <div className="w-full max-w-[440px] rounded-2xl bg-white p-6 shadow-[0_24px_70px_-30px_rgba(39,25,91,0.35)] sm:p-8">
        <div className="flex items-center gap-3">
          <img src="/images/rainbo-initiative.jpeg" alt="Rainbo Initiative" className="h-12 w-12 rounded-xl object-contain bg-[#fff5f8] p-1" />
          <div>
            <p className="text-[18px] font-bold leading-none text-ink-900">Rainbo Initiative</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-ink-500">Staff Portal</p>
          </div>
        </div>
        <h1 className="mt-6 text-[22px] font-bold tracking-tight text-ink-900">Staff sign in</h1>
        <p className="mt-1 text-[11.5px] text-ink-500">Admin, Center User and Field Staff accounts.</p>
        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div className="relative">
            <UserRound size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8b84a3]" />
            <input className="input h-[46px] pl-10" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required aria-label="Username" />
          </div>
          <div className="relative">
            <LockKeyhole size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8b84a3]" />
            <input className="input h-[46px] px-10" placeholder="Password" type={show ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} required aria-label="Password" />
            <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8b84a3]" onClick={() => setShow((v) => !v)} aria-label={show ? 'Hide password' : 'Show password'}>{show ? <EyeOff size={17} /> : <Eye size={17} />}</button>
          </div>
          {error && <div className="rounded-xl bg-[#fde7ef] px-3.5 py-2.5 text-[10.5px] text-[#b52a58]" role="alert">{error}</div>}
          <button type="submit" disabled={loading} className="btn btn-primary h-[46px] w-full disabled:opacity-70">{loading ? 'Signing in…' : 'Sign in'}</button>
        </form>
        <div className="mt-5 rounded-xl bg-[#faf8ff] p-3 text-[10px] text-ink-500">
          <p className="font-semibold text-ink-700 flex items-center gap-1.5"><Shield size={13} className="text-brand-600" /> Demo admin</p>
          <p className="mt-1">Username: <span className="font-semibold">rainbo-admin</span> · Password: <span className="font-semibold">Rainbo@2026</span></p>
        </div>
        <p className="mt-4 text-center text-[10px] text-ink-500"><Link href="/rainbo" className="font-semibold text-brand-700 hover:underline">Back to Rainbo Initiative</Link></p>
      </div>
      <Toast message={toast} onDone={() => setToast(null)} />
    </div>
  );
}
