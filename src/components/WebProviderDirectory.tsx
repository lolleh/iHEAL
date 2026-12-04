'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { MapPin, MessageCircle, Search } from 'lucide-react';
import { ProviderChat } from '@/components/ProviderChat';
import { DISTRICTS } from '@/lib/accounts';
import { formatDate } from '@/lib/utils';
import type { ProviderRow } from '@/lib/types';

const CATEGORIES = ['All Services', 'Healthcare', 'Legal', 'Counselling', 'GBV Response'] as const;

function Presence({ provider }: { provider: ProviderRow }) {
  const online = provider.is_online === 1;
  return (
    <span className={`inline-flex items-center gap-1.5 text-[11px] ${online ? 'text-[#2fa36b]' : 'text-[#7c7593]'}`}>
      <span className={`h-2 w-2 rounded-full ${online ? 'bg-[#2fa36b]' : 'bg-[#aaa3bd]'}`} />
      {online
        ? 'Online now'
        : `Last seen ${formatDate(provider.last_seen, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}`}
    </span>
  );
}

export function WebProviderDirectory({ providers }: { providers: ProviderRow[] }) {
  const [category, setCategory] = useState<string>('All Services');
  const [district, setDistrict] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [chatProvider, setChatProvider] = useState<ProviderRow | null>(null);

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    return providers.filter((provider) => {
      if (category !== 'All Services' && provider.category !== category) return false;
      if (district !== 'all' && provider.district !== district) return false;
      if (!q) return true;
      return `${provider.name} ${provider.services} ${provider.district} ${provider.address}`.toLowerCase().includes(q);
    });
  }, [providers, category, district, search]);

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`rounded-full px-4 py-2 text-[12px] font-semibold transition-colors ${
                category === item ? 'bg-[#5426a4] text-white' : 'bg-white text-[#6b6387] hover:bg-[#f4f0fc]'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="ml-auto flex w-full flex-1 flex-col gap-2 sm:max-w-[520px] sm:flex-row">
          <select
            aria-label="Select District"
            value={district}
            onChange={(event) => setDistrict(event.target.value)}
            className="w-full rounded-full border border-[#e6e2f1] bg-white px-4 py-2.5 text-[12px] outline-none focus:border-[#5b2bb5] sm:max-w-[220px]"
          >
            <option value="all">All Districts</option>
            {DISTRICTS.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
          <div className="relative w-full flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8b84a3]" />
            <input
              className="w-full rounded-full border border-[#e6e2f1] bg-white py-2.5 pl-10 pr-4 text-[12px] outline-none focus:border-[#5b2bb5]"
              aria-label="Search providers"
              placeholder="Search providers or districts"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((provider) => (
          <article key={provider.id} className="rounded-2xl border border-[#ece8f6] bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-[15px] font-bold text-ink-900">{provider.name}</h3>
                <p className="mt-1 text-[11px] font-semibold text-[#5b2bb5]">{provider.category}</p>
              </div>
              <span className="rounded-full bg-[#f4f0fc] px-2.5 py-1 text-[10px] text-[#5b2bb5]">Verified</span>
            </div>
            <p className="mt-3 text-[12px] leading-relaxed text-ink-500">{provider.description}</p>
            <div className="mt-3 flex items-center gap-1.5 text-[11px] text-ink-500">
              <MapPin size={13} /> {provider.address}, {provider.district}
            </div>
            <div className="mt-2"><Presence provider={provider} /></div>
            <div className="mt-4 grid grid-cols-1 gap-2 min-[360px]:grid-cols-2">
              <button
                type="button"
                className="rounded-xl border border-[#e6e2f1] px-3 py-2 text-[11px] font-semibold text-ink-700 hover:bg-[#faf8ff]"
                onClick={() => setChatProvider(provider)}
              >
                <MessageCircle size={13} className="mr-1 inline" />
                {provider.is_online === 1 ? 'Chat now' : 'Leave a message'}
              </button>
              <Link
                href={`/referral/new?provider=${provider.id}`}
                className="rounded-xl bg-[#5426a4] px-3 py-2 text-center text-[11px] font-semibold text-white hover:bg-[#3f1f80]"
              >
                Request Referral
              </Link>
            </div>
          </article>
        ))}
      </div>

      {visible.length === 0 && (
        <p className="rounded-2xl bg-white p-8 text-center text-[12px] text-ink-500">No providers match those filters.</p>
      )}

      <ProviderChat provider={chatProvider} open={chatProvider !== null} onClose={() => setChatProvider(null)} floating />
    </div>
  );
}
