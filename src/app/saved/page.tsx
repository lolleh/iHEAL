'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Bookmark, BookmarkX, X, Search, Shield, ChevronRight } from 'lucide-react';
import { PhoneShell } from '@/components/PhoneShell';
import { ScreenHeader } from '@/components/ScreenHeader';
import { BottomNav } from '@/components/BottomNav';
import { Sheet, Toast } from '@/components/ui';
import { getContent } from '@/lib/data';
import { formatDate } from '@/lib/utils';

export default function SavedPage() {
  const [savedIds, setSavedIds] = useState<number[]>([]);
  const [search, setSearch] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Load saved IDs from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('iheal_saved');
      if (stored) setSavedIds(JSON.parse(stored));
    } catch {
      setSavedIds([]);
    }
  }, []);

  const savedContent = useMemo(() => {
    if (savedIds.length === 0) return [];
    return getContent({ limit: savedIds.length * 10 }).filter((article) => savedIds.includes(article.id));
  }, [savedIds]);

  const filteredContent = useMemo(() => {
    if (!search.trim()) return savedContent;
    const q = search.toLowerCase();
    return savedContent.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q),
    );
  }, [savedContent, search]);

  return (
    <PhoneShell statusTone="dark">
      <ScreenHeader
        title="Saved"
        backHref="/home"
        right={
          <button
            type="button"
            className="icon-btn"
            aria-label="Search saved"
            onClick={() => setSearchOpen(true)}
          >
            <Search size={19} />
          </button>
        }
      />
      <div className="app-scroll bg-white">
        <div className="px-4 pb-6 pt-4">
          <div className="mb-4">
            <h2 className="text-[15px] font-bold tracking-tight text-ink-900">
              Saved Articles
            </h2>
            {savedIds.length === 0 ? (
              <p className="mt-2 text-[10.5px] text-ink-500">
                No articles saved yet. Tap Save on any article to save it here.
              </p>
            ) : null}
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search saved articles…"
              className="input mt-2 w-full h-[42px] bg-[#f5f4fb] text-[12px]"
              aria-label="Search saved articles"
              disabled={savedIds.length === 0}
            />
            <button
              disabled={savedIds.length === 0}
              onClick={() => setSearchOpen(true)}
              className="mt-2 text-[10px] text-brand-700 hover:underline"
            >
              Search
            </button>
          </div>

          {/* Saved articles */}
          {filteredContent.length > 0 ? (
            filteredContent.map((article) => {
              const isSaved = savedIds.includes(article.id);
              return (
                <div
                  key={article.id}
                  className="card card-press rounded-xl px-4 py-3 transition-transform hover:transform-y-[-1px] mb-2 flex items-start gap-3"
                >
                  <div className="flex-shrink-0 h-8 w-8 rounded-lg bg-brand-50 flex items-center justify-center">
                    <Bookmark size={16} fill={isSaved ? 'currentColor' : 'none'} className={isSaved ? 'text-amber-600' : 'text-ink-300'} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-[12px] font-medium text-ink-900 line-clamp-1">
                      <Link
                        href={`/article/${article.slug}`}
                        className="hover:text-brand-700 transition-colors"
                      >
                        {article.title}
                      </Link>
                    </h3>
                    <p className="text-[9px] text-ink-500 line-clamp-1 mt-0.5">
                      {article.excerpt}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      try {
                        const next = savedIds.includes(article.id)
                          ? savedIds.filter((id) => id !== article.id)
                          : [...savedIds, article.id];
                        setSavedIds(next);
                        localStorage.setItem('iheal_saved', JSON.stringify(next));
                        setSavedIds(next);
                        setToast(isSaved ? 'Removed from saved' : 'Saved article');
                      } catch {
                        setToast('Could not save/remove article');
                      }
                    }}
                    className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#c62a5e] text-[9px] mt-0.5"
                    aria-label={isSaved ? 'Remove from saved' : 'Save article'}
                  >
                    {isSaved ? <BookmarkX size={12} /> : <ChevronRight size={12} />}
                  </button>
                </div>
              );
            })) : (
            <div className="py-12 text-center text-ink-500">
              <Bookmark size={48} className="mx-auto mb-3 opacity-50" />
              <p>No saved articles yet</p>
              <p className="mt-2 text-[10px]">Articles you save will appear here.</p>
            </div>
          )}
        </div>
      </div>

      <Toast message={toast} onDone={() => setToast(null)} />
      <BottomNav />
    </PhoneShell>
  );
}