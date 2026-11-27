'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { getAllProviders } from '@/lib/admin-data';
import type { ProviderRow } from '@/lib/types';

export default function AdminProvidersPage() {
  const [providers, setProviders] = useState<ProviderRow[]>([]);

  useEffect(() => setProviders(getAllProviders()), []);

  return (
    <div className="mx-auto w-full max-w-[1400px] space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[21px] font-bold tracking-tight text-ink-900">Provider Directory</h1>
          <p className="mt-1 text-[11px] text-ink-500">Healthcare, legal, counselling and shelter providers.</p>
        </div>
        <Link href="/admin/providers/new" className="btn btn-primary h-9 text-[10.5px]"><Plus size={14} /> Add Provider</Link>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {providers.map((provider) => (
          <div key={provider.id} className="admin-card p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[11.5px] font-semibold text-ink-900">{provider.name}</p>
                <p className="mt-1 text-[9.5px] text-ink-500">{provider.category} · {provider.district}</p>
              </div>
              <span className="status-pill bg-[#e5f7ee] text-[#237a53]">Verified</span>
            </div>
            <p className="mt-3 line-clamp-2 text-[9.5px] leading-relaxed text-ink-500">{provider.description}</p>
            <div className="mt-4 flex gap-2">
              <Link href={`/admin/providers/edit?id=${provider.id}`} className="btn btn-soft h-8 flex-1 text-center text-[9.5px]">Edit</Link>
              <Link href={`/admin/providers/view?id=${provider.id}`} className="btn btn-ghost h-8 flex-1 text-center text-[9.5px]">View</Link>
            </div>
          </div>
        ))}
        {providers.length === 0 && <p className="admin-card p-8 text-center text-[10.5px] text-ink-500">No providers found.</p>}
      </div>
    </div>
  );
}
