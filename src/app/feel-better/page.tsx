'use client';

import { useEffect, useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Sun,
  Wind,
  Leaf,
  Heart,
  X,
  Search,
} from 'lucide-react';
import { PhoneShell } from '@/components/PhoneShell';
import { ScreenHeader } from '@/components/ScreenHeader';
import { BottomNav } from '@/components/BottomNav';
import { Accordion, Sheet, Toggle, Segmented } from '@/components/ui';
import { getContent, getContentBySlug } from '@/lib/data';
import { formatDate } from '@/lib/utils';

const FEEL_BETTER_TOPICS = [
  {
    title: 'Stress, Anxiety and Low Mood',
    subtitle: 'Small ways to care for your emotional wellbeing',
    slug: 'stress-anxiety-low-mood',
    category: 'Emotional Wellbeing',
    icon: Sun,
    tone: '#2fa36b',
    bg: '#e3f4ea',
  },
  {
    title: 'Breathing and Grounding',
    subtitle: 'Two simple exercises you can use anywhere',
    slug: 'breathing-and-grounding',
    category: 'Coping Tools',
    icon: Wind,
    tone: '#2fa36b',
    bg: '#e3f4ea',
  },
];

const COPING_FAQS = [
  {
    question: 'How do I know if I need professional support?',
    answer:
      'Speak to a health worker or counsellor if you feel hopeless most days for more than two weeks, cannot sleep or eat, cannot carry out daily tasks, are using alcohol or drugs to cope, or have thoughts of harming yourself or someone else.',
  },
  {
    question: 'Can these exercises replace therapy?',
    answer:
      'No. These exercises are supportive tools, not a diagnosis or therapy. A qualified professional can help you with your specific situation.',
  },
];

export default function FeelBetterPage() {
  const [activeTopic, setActiveTopic] = useState<'stress-anxiety-low-mood' | 'my-copings' | 'sleep-problems'>('stress-anxiety-low-mood');
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  const allContent = useMemo(() => {
    const modules = ['FEEL_BETTER'];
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
        title="Feel Better"
        backHref="/home"
        right={
          <button
            type="button"
            className="icon-btn"
            aria-label="Search wellbeing"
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
              Emotional Wellbeing
            </h2>
            <Segmented
              value={activeTopic}
              onChange={(val: string) =>
                setActiveTopic(val as 'stress-anxiety-low-mood' | 'my-copings' | 'sleep-problems')
              }
              options={FEEL_BETTER_TOPICS.map((t) => ({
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
                      <Sun size={18} className={activeTopic === 'stress-anxiety-low-mood' ? 'text-green-600' : 'text-ink-300'} />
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

          {/* FAQs accordion */}
          <Accordion items={COPING_FAQS} />

          {/* Search panel */}
          {searchOpen && (
            <Sheet
              open={searchOpen}
              onClose={() => setSearchOpen(false)}
              title="Search Wellbeing Content"
              eyebrow="Find coping tools"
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
                  aria-label="Search wellbeing content"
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