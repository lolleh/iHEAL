'use client';

import { Scale, Search } from 'lucide-react';
import { PhoneShell } from '@/components/PhoneShell';
import { ScreenHeader } from '@/components/ScreenHeader';
import { RightsSearchPanel } from '@/components/RightsSearchPanel';

export default function RightsSearchPage() {
  return (
    <PhoneShell statusTone="dark">
      <ScreenHeader title="Search Rights Content" backHref="/rights" />
      <div className="app-scroll bg-white">
        <div className="px-5 pb-8 pt-4">
          <div className="card mb-5 flex items-center gap-3 p-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <Search size={19} />
            </span>
            <div>
              <p className="text-[12px] font-semibold text-ink-900">Find rights and legal information</p>
              <p className="mt-0.5 text-[10px] leading-relaxed text-ink-500">Search Rights Content</p>
            </div>
            <Scale size={17} className="ml-auto shrink-0 text-brand-300" />
          </div>

          <p className="mb-4 text-[11.5px] leading-relaxed text-ink-500">
            Type a word or phrase and we will show the closest matching rights and legal articles as you type.
          </p>

          <RightsSearchPanel autoFocus />
        </div>
      </div>
    </PhoneShell>
  );
}
