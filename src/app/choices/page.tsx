'use client';

import { useEffect, useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Pill,
  CalendarHeart,
  Sparkles,
  X,
  Search,
} from 'lucide-react';
import { PhoneShell } from '@/components/PhoneShell';
import { ScreenHeader } from '@/components/ScreenHeader';
import { BottomNav } from '@/components/BottomNav';
import { Segmented, Sheet, Toggle, Accordion } from '@/components/ui';
import { getContent, getContentBySlug } from '@/lib/data';
import { formatDate } from '@/lib/utils';

const CHOICES_TOPICS = [
  {
    title: 'Contraceptive Methods',
    subtitle: 'Compare common methods and questions to ask a provider',
    slug: 'contraceptive-methods',
    category: 'Family Planning',
    icon: Pill,
    tone: '#f0a32a',
    bg: '#fdf1da',
  },
  {
    title: 'Myths and Facts',
    subtitle: 'Clear answers to common questions about contraception',
    slug: 'myths-and-facts',
    category: 'Family Planning',
    icon: Sparkles,
    tone: '#7b4bc9',
    bg: '#eee7fb',
  },
];

const CHOICES_FAQS = [
  {
    question: 'How do I choose the right method for me?',
    answer:
      'A qualified provider can explain the risks and benefits for your situation. You can bring a trusted person and ask for a female provider where available. You have the right to information, to ask questions and to choose freely.',
  },
  {
    question: 'Can I change methods later?',
    answer:
      'Yes. You can ask for a different method if one does not suit you. You do not have to accept pressure or judgement.',
  },
];

export default function ChoicesPage() {
  const [activeTopic, setActiveTopic] = useState<{ title: string; subtitle: string; slug: string; category: string; icon: any; tone: string; bg: string } | null>(CHOICES_TOPICS.find(t => t.slug === 'contraceptive-methods') || CHOICES_TOPICS[0]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  const allContent = useMemo(() => {
    const modules = ['CHOICES_PLANNING'];
    const results: any[] = [];
    for (const mod of modules) {
      results.push(...getContent({ module: mod, status: 'published', limit: 100 }));
    }
    return results;
  }, []);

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
        title="Choices & Planning"
        backHref="/home"
        right={
          <button
            type="button"
            className="icon-btn"
            aria-label="Search choices"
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
              Family Planning
            </h2>
            <Segmented
              value={activeTopic?.slug ?? CHOICES_TOPICS[0].slug}
              onChange={(val: string) => setActiveTopic(CHOICES_TOPICS.find(t => t.slug === val)!)}
              options={CHOICES_TOPICS.map((t) => ({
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
                      <Pill size={18} className={activeTopic && activeTopic.title === 'Contraceptive Methods' ? 'text-amber-600' : 'text-ink-300'} />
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
                No articles found. Try selecting a topic above or searching below.
              </p>
            )}
          </div>

          {/* FAQs */}
          <Accordion items={CHOICES_FAQS} />

          {/* Search panel */}
          {searchOpen && (
            <Sheet
              open={searchOpen}
              onClose={() => setSearchOpen(false)}
              title="Search Choices Content"
              eyebrow="Find family planning information"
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
                  placeholder="Search topics or keywords…"
                  className="input h-[42px] bg-white"
                  aria-label="Search choices content"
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