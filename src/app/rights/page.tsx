'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, Scale, Landmark, BookOpen, Search } from 'lucide-react';
import { PhoneShell } from '@/components/PhoneShell';
import { ScreenHeader } from '@/components/ScreenHeader';
import { BottomNav } from '@/components/BottomNav';
import { Accordion, Segmented, Sheet, Toast } from '@/components/ui';
import { getContent, getContentBySlug } from '@/lib/data';
import { MODULE_LABEL } from '@/lib/types';
import { formatDate } from '@/lib/utils';

const RIGHTS_TOPICS = [
  { title: 'Women\'s Rights', slug: 'womens-rights', category: "Women's Rights", icon: 'landmark', tone: '#7b4bc9', bg: '#eee7fb' },
  { title: 'Protection from Violence', slug: 'protection-from-violence', category: 'Protection', icon: 'shieldCheck', tone: '#f0a32a', bg: '#fdf1da' },
  { title: 'Legal Assistance', slug: 'legal-assistance', category: 'Legal Assistance', icon: 'scale', tone: '#3b82f6', bg: '#e3effd' },
  { title: 'Your Choices', slug: 'your-choices', category: 'Your Choices', icon: 'heartHandshake', tone: '#e93b74', bg: '#fde7ef' },
];

export default function RightsPage() {
  const [activeTopic, setActiveTopic] = useState<string>('womens-rights');
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  const allContent = useMemo(
    () => getContent({ module: 'RIGHTS_LEGAL', status: 'published', limit: 100 }),
    [],
  );

  const filteredContent = useMemo(() => {
    if (!query.trim()) return allContent;
    const q = query.toLowerCase();
    return allContent.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q),
    );
  }, [allContent, query]);

  return (
    <PhoneShell statusTone="dark">
      <ScreenHeader
        title="Rights & Legal Help"
        backHref="/home"
        right={
          <button
            type="button"
            className="icon-btn"
            aria-label="Search rights"
            onClick={() => setSearchOpen(true)}
          >
            <Search size={19} />
          </button>
        }
      />
      <div className="app-scroll bg-white">
        <div className="px-4 pb-6 pt-4">
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-3">
              <h2 className="text-[15px] font-bold tracking-tight text-ink-900">
                {MODULE_LABEL['RIGHTS_LEGAL']}
              </h2>
              <button
                type="button"
                className="icon-btn text-ink-600 hover:bg-[#f4f1fb] rounded-lg p-1.5"
                aria-label="Search rights"
                onClick={() => setSearchOpen(true)}
              >
                <Search size={16} />
              </button>
            </div>

            <Segmented
              value={activeTopic}
              onChange={setActiveTopic}
              options={RIGHTS_TOPICS.map((t) => ({
                value: t.slug,
                label: t.title,
              }))}
            />
          </div>

          {/* Topic content */}
          <div>
            {filteredContent.length > 0 ? (
              filteredContent.map((article) => (
                <div
                  key={article.id}
                  className="card card-press rounded-xl px-4 py-4 transition-transform hover:transform-y-[-1px] mb-3"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 h-10 w-10 rounded-lg bg-brand-50 flex items-center justify-center">
                      <Scale size={18} className={activeTopic === article.slug ? 'text-brand-600' : 'text-ink-300'} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-[13px] font-semibold text-ink-900 line-clamp-1">
                        <Link
                          href={`/article/${article.slug}`}
                          className="hover:text-brand-700 transition-colors"
                        >
                          {article.title}
                        </Link>
                      </h3>
                      <p className="text-[10px] text-ink-500 line-clamp-1 mt-0.5">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>
                </div>
              ))) : (
              <p className="mt-6 text-center text-ink-500">
                No articles found. Try searching below.
              </p>
            )}
          </div>

          {/* Search panel */}
          {searchOpen && (
            <Sheet
              open={searchOpen}
              onClose={() => setSearchOpen(false)}
              title="Search Rights Content"
              eyebrow="Find legal information"
            >
              <form
                className="space-y-3 p-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSearchOpen(false);
                }}
              >
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search topics, articles, or keywords…"
                  className="input h-[42px] bg-white"
                  aria-label="Search rights content"
                />
                <button
                  type="submit"
                  className="btn btn-primary w-full text-[11px]"
                >
                  Search
                </button>
              </form>
            </Sheet>
          )}
        </div>
      </div>

      <BottomNav />
    </PhoneShell>
  );
}