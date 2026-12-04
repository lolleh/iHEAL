'use client';

import Link from 'next/link';
import { ArrowLeft, ExternalLink } from 'lucide-react';

export default function RainboWebsitePage() {
  return (
    <div className="min-h-screen bg-[#f8f7fd]">
      <div className="sticky top-0 z-20 border-b border-[#ece8f6] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1200px] items-center gap-3 px-4 py-3">
          <Link href="/rainbo" className="inline-flex items-center gap-1.5 rounded-full bg-[#fdecef] px-3 py-2 text-[11px] font-semibold text-[#8f2452] hover:bg-[#f9d8e2]">
            <ArrowLeft size={14} /> Back to iHEAL
          </Link>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[12px] font-semibold text-ink-900">Rainbo Initiative Website</p>
            <p className="truncate text-[10px] text-ink-500">rainboinitiative.org</p>
          </div>
          <a href="https://rainboinitiative.org/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-full border border-[#e6e2f1] px-3 py-2 text-[10px] font-semibold text-ink-600 hover:bg-[#faf8ff]">
            Open external <ExternalLink size={12} />
          </a>
        </div>
      </div>
      <div className="mx-auto max-w-[1200px] p-3 sm:p-4">
        <div className="overflow-hidden rounded-2xl border border-[#ece8f6] bg-white shadow-sm">
          <iframe
            src="https://rainboinitiative.org/"
            title="Rainbo Initiative website"
            className="h-[calc(100vh-88px)] w-full"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}
