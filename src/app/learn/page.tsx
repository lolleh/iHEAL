'use client';

import { useEffect, useMemo, useState, type KeyboardEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Baby,
  CalendarHeart,
  HeartPulse,
  MapPin,
  Scale,
  Search,
} from 'lucide-react';
import { PhoneShell } from '@/components/PhoneShell';
import { ScreenHeader } from '@/components/ScreenHeader';
import { BottomNav } from '@/components/BottomNav';
import { Sheet, Segmented } from '@/components/ui';
import { getContent } from '@/lib/data';
import { suggestLearn, type LearnSearchItem, type LearnSuggestion } from '@/lib/search';

export default function LearnPage() {
  const router = useRouter();
  const [tab, setTab] = useState<'care' | 'rights' | 'wellness'>('care');
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  const careContent = useMemo(
    () => getContent({ module: 'CARE_WELLNESS', status: 'published', limit: 50 }),
    [],
  );

  const rightsContent = useMemo(
    () => getContent({ module: 'RIGHTS_LEGAL', status: 'published', limit: 50 }),
    [],
  );

  const wellnessModules = useMemo(
    () =>
      [
        {
          key: 'Menstrual Health',
          slug: 'menstrual-health',
          title: 'Menstrual Health Tips',
        },
        {
          key: 'Reproductive Health',
          slug: 'reproductive-health',
          title: 'Reproductive Health: Know Your Options',
        },
        {
          key: 'Family Planning',
          slug: 'family-planning',
          title: 'Family Planning Guide',
        },
        {
          key: 'Maternal Health',
          slug: 'maternal-health',
          title: 'Maternal Health: Healthy Mothers, Healthy Babies',
        },
      ],
    [],
  );

  const allContent = useMemo(
    () => getContent({ status: 'published', limit: 50 }),
    [],
  );

  const searchIndex = useMemo<LearnSearchItem[]>(
    () => [
      ...allContent.map((article) => ({
        id: `content-${article.id}`,
        title: String(article.title ?? ''),
        excerpt: String(article.excerpt ?? ''),
        category: String(article.category ?? 'Learn'),
        body: String(article.body ?? ''),
        keywords:
          article.module === 'RIGHTS_LEGAL'
            ? ['rights', 'legal', 'law', 'abuse', 'violence', 'safety', 'protection']
            : article.module === 'CARE_WELLNESS'
              ? ['care', 'health', 'wellness', 'symptoms', 'body']
              : ['emotional', 'wellbeing', 'stress', 'mood', 'support'],
        href: `/article/${article.slug}`,
        kind: 'article' as const,
      })),
      ...wellnessModules.map((module) => ({
        id: `guide-${module.slug}`,
        title: module.title,
        excerpt: `${module.key} guide`,
        category: module.key,
        body: '',
        keywords: [module.key, 'wellness', 'guide'],
        href: `/care/${module.slug}`,
        kind: 'guide' as const,
      })),
    ],
    [allContent, wellnessModules],
  );

  const suggestions = useMemo(() => suggestLearn(query, searchIndex, 6), [query, searchIndex]);
  const hasQuery = query.trim().length > 0;

  function handleSearchKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Escape') {
      setQuery('');
      return;
    }
    if (event.key === 'Enter' && suggestions[0]) {
      event.preventDefault();
      setSearchOpen(false);
      setQuery('');
      router.push(suggestions[0].item.href);
    }
  }

  return (
    <PhoneShell statusTone="dark">
      <ScreenHeader
        title="Learn"
        backHref="/home"
        right={
          <button
            type="button"
            className="icon-btn"
            aria-label="Search learn"
            onClick={() => setSearchOpen(true)}
          >
            <Search size={19} />
          </button>
        }
      />
      <div className="app-scroll bg-white">
        <div className="px-4 pb-6 pt-4">
          <div className="mb-4">
            <Segmented
              value={tab}
              onChange={setTab}
              options={[
                { value: 'care' as const, label: 'Care & Health' },
                { value: 'rights' as const, label: 'Rights & Legal' },
                { value: 'wellness' as const, label: 'Wellness Guides' },
              ]}
            />
            <input
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={handleSearchKeyDown}
              placeholder="Search articles, symptoms or topics…"
              className="input mt-2 h-[42px] bg-[#f5f4fb] text-[12px]"
              aria-label="Search articles"
            />
            {hasQuery && (
              <div className="mt-2">
                <SearchSuggestions suggestions={suggestions} query={query} onNavigate={() => setQuery('')} />
              </div>
            )}
          </div>

          <div>
            <CareTab content={careContent} />
            <RightsTab content={rightsContent} />
            <WellnessTab modules={wellnessModules} />
          </div>

          <Sheet
            open={searchOpen}
            onClose={() => setSearchOpen(false)}
            title="Search Learn Content"
            eyebrow="Find articles and guides"
          >
            <form
              className="space-y-3 p-4"
              onSubmit={(event) => {
                event.preventDefault();
                if (suggestions[0]) {
                  setSearchOpen(false);
                  setQuery('');
                  router.push(suggestions[0].item.href);
                  return;
                }
                setSearchOpen(false);
              }}
            >
              <input
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={handleSearchKeyDown}
                placeholder="Try “period pain” or “birth control”…"
                className="input h-[42px] bg-white"
                aria-label="Search learn content"
              />
              {hasQuery && (
                <SearchSuggestions
                  suggestions={suggestions}
                  query={query}
                  onNavigate={() => {
                    setSearchOpen(false);
                    setQuery('');
                  }}
                />
              )}
              <button type="submit" className="btn btn-primary w-full text-[11px]">
                Open Top Match
              </button>
            </form>
          </Sheet>
        </div>
      </div>

      <BottomNav />
    </PhoneShell>
  );
}

function SearchSuggestions({
  suggestions,
  query,
  onNavigate,
}: {
  suggestions: LearnSuggestion[];
  query: string;
  onNavigate: () => void;
}) {
  if (!query.trim()) return null;
  if (suggestions.length === 0) {
    return (
      <p className="rounded-xl bg-[#faf8ff] px-3 py-3 text-[10.5px] leading-relaxed text-ink-500">
        No close matches for “{query.trim()}”. Try a shorter word like period, womb, rights or pregnancy.
      </p>
    );
  }

  return (
    <div className="rounded-xl border border-[#ece7f8] bg-white p-2 shadow-sm">
      <p className="px-1 pb-1.5 text-[9.5px] font-semibold uppercase tracking-[0.12em] text-ink-400">
        Closest matches
      </p>
      <div className="space-y-1">
        {suggestions.map(({ item, exact, matched }) => (
          <Link
            key={item.id}
            href={item.href}
            onClick={onNavigate}
            className="block rounded-lg px-2 py-2 transition hover:bg-[#f7f4fe]"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="min-w-0 flex-1 truncate text-[11px] font-semibold text-ink-900">{item.title}</p>
              <span className="shrink-0 rounded-full bg-brand-50 px-1.5 py-0.5 text-[8px] font-bold uppercase text-brand-700">
                {exact ? 'Match' : 'Closest'}
              </span>
            </div>
            <p className="mt-0.5 truncate text-[9px] text-ink-500">
              {item.category}
              {matched.length > 0 ? ` · ${matched.join(', ')}` : ''}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}

function CareTab({ content }: { content: any[] }) {
  if (content.length === 0) {
    return <p className="mt-4 text-center text-ink-500">No care articles found.</p>;
  }
  return (
    <div>
      {content.map((article) => (
        <div
          key={article.id}
          className="card card-press rounded-xl px-4 py-3 transition-transform hover:transform-y-[-1px] mb-2"
        >
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 h-8 w-8 rounded-lg bg-brand-50 flex items-center justify-center">
              <HeartPulse size={16} className="text-pink-600" />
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
          </div>
        </div>
      ))}
    </div>
  );
}

function RightsTab({ content }: { content: any[] }) {
  if (content.length === 0) {
    return <p className="mt-4 text-center text-ink-500">No rights articles found.</p>;
  }
  return (
    <div>
      {content.map((article) => (
        <div
          key={article.id}
          className="card card-press rounded-xl px-4 py-3 transition-transform hover:transform-y-[-1px] mb-2"
        >
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 h-8 w-8 rounded-lg bg-brand-50 flex items-center justify-center">
              <Scale size={16} className="text-violet-600" />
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
          </div>
        </div>
      ))}
    </div>
  );
}

function WellnessTab({ modules }: { modules: { key: string; slug: string; title: string }[] }) {
  if (modules.length === 0) {
    return <p className="mt-4 text-center text-ink-500">No wellness guides found.</p>;
  }
  return (
    <div>
      <div className="grid grid-cols-2 gap-3">
        {modules.map((module) => (
          <Link
            key={module.key}
            href={`/care/${module.slug}`}
            className="card card-press rounded-xl px-3.5 py-3.5 transition-transform hover:transform-y-[-1px]"
          >
            <span
              className="flex h-9 w-9 items-center justify-center rounded-full mb-2"
            >
              {module.key === 'Menstrual Health' && (
                <HeartPulse size={18} className="text-pink-600" />
              )}
            {module.key === 'Reproductive Health' && (
              <MapPin size={18} className="text-blue-600" />
            )}
          {module.key === 'Family Planning' && (
              <CalendarHeart size={18} className="text-amber-600" />
            )}
        {module.key === 'Maternal Health' && (
              <Baby size={18} className="text-violet-600" />
            )}
            </span>
            <span className="text-[11px] font-medium text-ink-900 line-clamp-1">
              {module.title}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
