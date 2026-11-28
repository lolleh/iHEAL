'use client';

import { Search } from 'lucide-react';
import { PhoneShell } from '@/components/PhoneShell';
import { ScreenHeader } from '@/components/ScreenHeader';
import { LearnSearchPanel } from '@/components/LearnSearchPanel';

export default function LearnSearchPage() {
  return (
    <PhoneShell statusTone="dark">
      <ScreenHeader title="Search Learn" backHref="/learn" />
      <div className="app-scroll bg-white">
        <div className="px-5 pb-8 pt-4">
          <div className="card mb-5 flex items-center gap-3 p-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <Search size={19} />
            </span>
            <div>
              <p className="text-[12px] font-semibold text-ink-900">Find articles and guides</p>
              <p className="mt-0.5 text-[10px] leading-relaxed text-ink-500">Search Learn Content</p>
            </div>
          </div>

          <p className="mb-4 text-[11.5px] leading-relaxed text-ink-500">
            Type a word or phrase and we will show the closest matching articles and guides as you type.
          </p>

          <LearnSearchPanel variant="page" autoFocus />
        </div>
      </div>
    </PhoneShell>
  );
}
