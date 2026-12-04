'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowLeft, ExternalLink, RefreshCw } from 'lucide-react';

export default function RainboWebsitePage() {
  const [loaded, setLoaded] = useState(false);
  const [key, setKey] = useState(0);
  return (
    <div className="min-h-screen bg-[#f8f7fd]">
      <div className="sticky top-0 z-20 border-b border-[#ece8f6] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1200px] items-center gap-3 px-4 py-3">
          <Link href="/rainbo" className="inline-flex items-center gap-1.5 rounded-full bg-[#fdecef] px-3 py-2 text-[11px] font-semibold text-[#8f2452] hover:bg-[#f9d8e2]">
            <ArrowLeft size={14} /> Back to iHEAL
          </Link>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[12px] font-semibold text-ink-900">Rainbo Initiative Website</p>
            <p className="truncate text-[10px] text-ink-500">{loaded ? 'rainboinitiative.org' : 'Loading website…'}</p>
          </div>
          <button type="button" onClick={() => { setLoaded(false); setKey((k) => k + 1); }} className="inline-flex items-center gap-1 rounded-full border border-[#e6e2f1] px-3 py-2 text-[10px] font-semibold text-ink-600 hover:bg-[#faf8ff]"><RefreshCw size={12} /> Reload</button>
          <a href="https://rainboinitiative.org/" target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1 rounded-full border border-[#e6e2f1] px-3 py-2 text-[10px] font-semibold text-ink-600 hover:bg-[#faf8ff]">
            Open external <ExternalLink size={12} />
          </a>
        </div>
      </div>
      <div className="mx-auto max-w-[1200px] p-3 sm:p-4">
        <div className="relative overflow-hidden rounded-2xl border border-[#ece8f6] bg-white shadow-sm">
          {!loaded && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-white/95 p-6 text-center">
              <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#f0d7e1] border-t-[#c62857]" />
              <p className="text-[12px] font-semibold text-ink-900">Loading Rainbo Initiative website</p>
              <p className="max-w-[360px] text-[10px] text-ink-500">If it is slow or blocked by the site, use Open external for the fastest experience.</p>
              <a href="https://rainboinitiative.org/" target="_blank" rel="noreferrer noopener" className="btn btn-primary text-[10px]">Open rainboinitiative.org</a>
            </div>
          )}
          <iframe
            key={key}
            src="https://rainboinitiative.org/"
            title="Rainbo Initiative website"
            className="h-[calc(100vh-88px)] w-full"
            loading="eager"
            referrerPolicy="no-referrer-when-downgrade"
            onLoad={() => setLoaded(true)}
          />
        </div>
      </div>
    </div>
  );
}
