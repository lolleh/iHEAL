'use client';

import { useEffect, useState } from 'react';
import { Bell, Search, Shield, UserRound } from 'lucide-react';

export default function AdminTopbar() {
  const [name, setName] = useState('Administrator');

  useEffect(() => {
    setName(localStorage.getItem('iheal_name') ?? 'Administrator');
  }, []);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-[#ece9f6] bg-white/95 px-4 backdrop-blur sm:px-6 lg:pl-6">
      <div className="ml-12 flex min-w-0 items-center gap-3 lg:ml-0">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f1ecfb] text-[#5426a4]">
          <Shield size={18} />
        </span>
        <div className="min-w-0">
          <p className="truncate text-[12px] font-bold text-ink-900">Admin Portal</p>
          <p className="truncate text-[9.5px] text-ink-500">Welcome back, {name}</p>
        </div>
      </div>

      <div className="relative ml-auto hidden w-[230px] sm:block">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
        <input type="text" placeholder="Search…" className="input h-9 w-full pl-9 text-[11px]" aria-label="Search" />
      </div>

      <button type="button" className="relative rounded-full p-2 text-ink-500 hover:bg-[#f6f3fc]" aria-label="Notifications">
        <Bell size={18} />
        <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#e93b74] ring-2 ring-white" />
      </button>
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#5426a4] text-white">
        <UserRound size={17} />
      </div>
    </header>
  );
}
