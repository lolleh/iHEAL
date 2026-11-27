'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { ProviderForm } from '@/components/ProviderForm';
import { getProviderById, upsertProvider } from '@/lib/admin-data';
import type { ProviderRow } from '@/lib/types';

export default function AdminProviderEditPage() {
  const router = useRouter();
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
    <div className="mx-auto w-full max-w-[940px] space-y-5">
      <Link href="/admin/providers" className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold text-brand-700 hover:underline">
        <ArrowLeft size={14} /> Back to providers
      </Link>
      <div>
        <h1 className="text-[21px] font-bold tracking-tight text-ink-900">Edit Provider</h1>
        <p className="mt-1 text-[11px] text-ink-500">Update the directory details for {provider.name}.</p>
      </div>
      <ProviderForm
        initial={provider}
        onSaved={(row) => {
          upsertProvider(row);
          router.push('/admin/providers');
        }}
      />
    </div>
  );
}
