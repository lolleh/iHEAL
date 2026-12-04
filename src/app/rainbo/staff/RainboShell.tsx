'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { BarChart3, ClipboardList, LayoutDashboard, LogOut, Menu, Shield, UserPlus, Users, X } from 'lucide-react';
import { clearSession, currentRainboUser, logActivity } from '@/lib/rainbo/store';
import type { RainboUser } from '@/lib/rainbo/types';

const NAV = [
  { href: '/rainbo/staff/dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['admin', 'center', 'field'] },
  { href: '/rainbo/staff/referrals', label: 'Referrals', icon: ClipboardList, roles: ['admin', 'center', 'field'] },
  { href: '/rainbo/staff/field-referral', label: 'Field Referral', icon: UserPlus, roles: ['field'] },
  { href: '/rainbo/staff/users', label: 'Users', icon: Users, roles: ['admin'] },
  { href: '/rainbo/staff/reports', label: 'Reports', icon: BarChart3, roles: ['admin'] },
] as const;

export default function RainboShell({ children, title, subtitle }: { children: React.ReactNode; title: string; subtitle?: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<RainboUser | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const u = currentRainboUser();
    if (!u) { router.replace('/rainbo/staff/login'); return; }
    setUser(u);
  }, [router, pathname]);

  if (!user) return <div className="min-h-screen bg-[#f7f4fe] flex items-center justify-center text-sm text-ink-500">Loading staff portal…</div>;

  const nav = NAV.filter((n) => (n.roles as readonly string[]).includes(user.role));
  function logout() {
    if (user) logActivity(user, 'logout', 'session', user.id);
    clearSession();
    router.push('/rainbo/staff/login');
  }

  return (
    <div className="min-h-screen bg-[#f7f4fe] lg:flex">
      <aside className={`fixed inset-y-0 left-0 z-50 w-[260px] bg-[#2c1a68] text-white transform transition-transform lg:static lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <img src="/images/rainbo-initiative.jpeg" alt="Rainbo" className="h-9 w-9 rounded-lg bg-white object-contain p-0.5" />
            <div><p className="text-[13px] font-bold">Rainbo Staff</p><p className="text-[9px] text-white/60 uppercase tracking-[0.12em]">{user.role}</p></div>
          </div>
          <button className="lg:hidden text-white/70" onClick={() => setOpen(false)} aria-label="Close menu"><X size={18} /></button>
        </div>
        <nav className="p-3 space-y-1">
          {nav.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[12px] font-semibold ${active ? 'bg-white/15 text-white' : 'text-white/75 hover:bg-white/10'}`}>
                <Icon size={16} /> {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10">
          <p className="text-[11px] font-semibold truncate">{user.fullName}</p>
          <p className="text-[9px] text-white/60 truncate">{user.center}</p>
          <button onClick={logout} className="mt-3 flex w-full items-center gap-2 rounded-xl bg-white/10 px-3 py-2 text-[11px] font-semibold text-white/85 hover:bg-white/15"><LogOut size={14} /> Sign out</button>
        </div>
      </aside>
      {open && <div className="fixed inset-0 z-40 bg-black/30 lg:hidden" onClick={() => setOpen(false)} />}
      <div className="flex-1 min-w-0">
        <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-[#e8e2f6] bg-white/95 px-4 py-3 backdrop-blur sm:px-6">
          <button className="lg:hidden text-ink-600" onClick={() => setOpen(true)} aria-label="Open menu"><Menu size={20} /></button>
          <div className="min-w-0 flex-1">
            <h1 className="text-[17px] font-bold text-ink-900 truncate">{title}</h1>
            {subtitle && <p className="text-[10px] text-ink-500 truncate">{subtitle}</p>}
          </div>
          <div className="hidden sm:flex items-center gap-2 rounded-full bg-[#f4f0fc] px-3 py-1.5 text-[10px] font-semibold text-[#5426a4]"><Shield size={12} /> {user.role === 'admin' ? 'Admin' : user.role === 'center' ? 'Center User' : 'Field Staff'}</div>
        </header>
        <main className="p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
