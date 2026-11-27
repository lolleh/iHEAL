'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import AdminSidebar from './AdminSidebar';
import AdminTopbar from './AdminTopbar';

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);
  const isLoginPage = pathname === '/admin/login';

  useEffect(() => {
    if (isLoginPage) {
      setAuthorized(true);
      return;
    }

    try {
      if (window.localStorage.getItem('iheal_role') !== 'admin') {
        router.replace('/admin/login');
        return;
      }
      setAuthorized(true);
    } catch {
      router.replace('/admin/login');
    }
  }, [isLoginPage, router]);

  if (isLoginPage) return <>{children}</>;

  if (!authorized) {
    return (
      <div className="admin-body flex min-h-screen items-center justify-center p-6">
        <div className="rounded-2xl border border-[#e6e2f1] bg-white px-6 py-4 text-sm font-semibold text-ink-600 shadow-sm">
          Checking admin access…
        </div>
      </div>
    );
  }

  return (
    <div className="admin-body lg:flex">
      <AdminSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <AdminTopbar />
        <main className="admin-content min-w-0 flex-1 p-4 pt-16 sm:p-6 sm:pt-6 lg:pt-6">{children}</main>
      </div>
    </div>
  );
}
