'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Clock3, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { getProviderById } from '@/lib/admin-data';
import type { ProviderRow } from '@/lib/types';

export default function AdminProviderViewPage() {
  const [provider, setProvider] = useState<ProviderRow | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const id = Number(new URLSearchParams(window.location.search).get('id'));
    setProvider(Number.isFinite(id) ? getProviderById(id) : null);
    setLoaded(true);
  }, []);

  if (!loaded) return null;
  if (!provider) return <div className="admin-card p-8 text-center text-[11px] text-ink-500">Provider not found.</div>;

  return (
    <div className="mx-auto w-full max-w-[860px] space-y-5">
      <Link href="/admin/providers" className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold text-brand-700 hover:underline">
        <ArrowLeft size={14} /> Back to providers
      </Link>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[21px] font-bold tracking-tight text-ink-900">{provider.name}</h1>
          <p className="mt-1 text-[11px] text-ink-500">{provider.category} · {provider.district}</p>
        </div>
        <Link href={`/admin/providers/edit?id=${provider.id}`} className="btn btn-primary h-9 text-[10.5px]">Edit provider</Link>
      </div>

      <div className="admin-card p-4 sm:p-6">
        <div className="flex flex-wrap gap-2">
          <span className="chip bg-brand-50 text-brand-700">{provider.verification_status}</span>
          <span className={`status-pill ${provider.is_online === 1 ? 'bg-[#e5f7ee] text-[#237a53]' : 'bg-[#f3f1f8] text-[#6b6387]'}`}>
            {provider.is_online === 1 ? 'Online now' : 'Offline'}
          </span>
        </div>
        <p className="mt-4 text-[12px] leading-relaxed text-ink-600">{provider.description}</p>
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <p className="flex items-start gap-2 text-[10.5px] text-ink-600"><MapPin size={14} className="mt-0.5 shrink-0 text-brand-600" /> {provider.address}, {provider.community ?? provider.district}</p>
          <p className="flex items-start gap-2 text-[10.5px] text-ink-600"><Phone size={14} className="mt-0.5 shrink-0 text-brand-600" /> {provider.phone}</p>
          <p className="flex items-start gap-2 text-[10.5px] text-ink-600"><Clock3 size={14} className="mt-0.5 shrink-0 text-brand-600" /> {provider.hours}</p>
          <p className="flex items-start gap-2 text-[10.5px] text-ink-600"><ShieldCheck size={14} className="mt-0.5 shrink-0 text-brand-600" /> Verified {provider.verification_date ?? 'recently'} by {provider.verified_by ?? 'iHEAL admin'}</p>
        </div>
        <div className="mt-5 space-y-2 border-t border-[#eeeaf7] pt-4 text-[10.5px]">
          <p><span className="text-ink-500">Services:</span> {provider.services}</p>
          <p><span className="text-ink-500">Languages:</span> {provider.languages}</p>
          {provider.email && <p><span className="text-ink-500">Email:</span> {provider.email}</p>}
          {provider.eligibility && <p><span className="text-ink-500">Eligibility:</span> {provider.eligibility}</p>}
          {provider.referral_procedure && <p><span className="text-ink-500">Referral procedure:</span> {provider.referral_procedure}</p>}
        </div>
      </div>
    </div>
  );
}
