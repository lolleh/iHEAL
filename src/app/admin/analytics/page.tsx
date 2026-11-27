import Link from 'next/link';
import { ArrowUpRight, BookOpen, HeartPulse, Sparkles } from 'lucide-react';
import { getContent, getDashboardStats, getTopServices, getEngagementSeries, getModuleUsage } from '@/lib/data';
import { SYMPTOM_GROUPS } from '@/lib/symptoms';

const TOPICS = [
  { title: 'Menstrual Health', subtitle: 'Tips and resources', category: 'Menstrual Health', href: '/care/menstrual-health', tone: '#e93b74' },
  { title: 'Reproductive Health', subtitle: 'Know your options', category: 'Reproductive Health', href: '/care/reproductive-health', tone: '#3b82f6' },
  { title: 'Family Planning', subtitle: 'Plan your future', category: 'Family Planning', href: '/care/family-planning', tone: '#e0961f' },
  { title: 'Uterine Health', subtitle: 'Understand your womb', category: 'Uterine Health', href: '/care/uterine-health', tone: '#b84bd3' },
  { title: 'Maternal Health', subtitle: 'Healthy mothers, healthy babies', category: 'Maternal Health', href: '/care/maternal-health', tone: '#7b4bc9' },
];

export default function AdminAnalyticsPage() {
  const stats = getDashboardStats();
  const topServices = getTopServices();
  const engagementSeries = getEngagementSeries();
  const moduleUsage = getModuleUsage();
  const maxEngagement = Math.max(...engagementSeries.map((item) => item.value), 1);

  const topicAnalysis = TOPICS.map((topic) => {
    const articles = getContent({ module: 'CARE_WELLNESS', category: topic.category, status: 'published' });
    return { ...topic, articles };
  });
  const symptomCount = SYMPTOM_GROUPS.reduce((sum, group) => sum + group.options.length, 0);
  const moodGroup = SYMPTOM_GROUPS.find((group) => group.title === 'Moods');

  return (
    <div className="mx-auto w-full max-w-[1400px] space-y-5">
      <div>
        <h1 className="text-[21px] font-bold tracking-tight text-ink-900">Analytics</h1>
        <p className="mt-1 text-[11px] text-ink-500">Content reach, care topic coverage and symptom/mood tracking signals.</p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <div className="admin-card p-4"><p className="text-[10.5px] text-ink-500">Reviewed care articles</p><p className="mt-2 text-[24px] font-bold text-ink-900">{topicAnalysis.reduce((sum, topic) => sum + topic.articles.length, 0)}</p><p className="mt-1 text-[9.5px] text-ink-500">Across 5 care topics</p></div>
        <div className="admin-card p-4"><p className="text-[10.5px] text-ink-500">Symptoms & moods tracked</p><p className="mt-2 text-[24px] font-bold text-ink-900">{symptomCount}</p><p className="mt-1 text-[9.5px] text-ink-500">Across {SYMPTOM_GROUPS.length} tracker groups</p></div>
        <div className="admin-card p-4"><p className="text-[10.5px] text-ink-500">Mood options</p><p className="mt-2 text-[24px] font-bold text-ink-900">{moodGroup?.options.length ?? 0}</p><p className="mt-1 text-[9.5px] text-ink-500">In the Cycle Tracker</p></div>
        <div className="admin-card p-4"><p className="text-[10.5px] text-ink-500">Providers verified</p><p className="mt-2 text-[24px] font-bold text-ink-900">{stats.verifiedRate}%</p><p className="mt-1 text-[9.5px] text-ink-500">Directory quality signal</p></div>
      </div>

      <section className="admin-card overflow-hidden">
        <div className="flex items-center gap-2 border-b border-[#eeeaf7] px-4 py-4 sm:px-5">
          <BookOpen size={16} className="text-brand-600" />
          <div>
            <h2 className="text-[13px] font-bold text-ink-900">Reviewed care topic analysis</h2>
            <p className="mt-0.5 text-[9.5px] text-ink-500">Coverage shown to users in Care & Wellness.</p>
          </div>
        </div>
        <div className="hidden overflow-x-auto lg:block">
          <table className="admin-table w-full min-w-[720px]">
            <thead><tr><th>Topic</th><th>User-facing summary</th><th>Coverage</th><th>Articles</th><th>Action</th></tr></thead>
            <tbody>
              {topicAnalysis.map((topic) => (
                <tr key={topic.category}>
                  <td><span className="inline-flex items-center gap-2 font-semibold text-ink-900"><span className="h-2.5 w-2.5 rounded-full" style={{ background: topic.tone }} /> {topic.title}</span></td>
                  <td className="text-ink-500">{topic.subtitle}</td>
                  <td><span className="status-pill bg-[#e5f7ee] text-[#237a53]">{topic.articles.length ? 'Reviewed' : 'Needs review'}</span></td>
                  <td className="whitespace-nowrap">{topic.articles.length === 1 ? '1 reviewed article' : `${topic.articles.length} reviewed articles`}</td>
                  <td><Link href={topic.href} className="inline-flex items-center gap-1 text-[9.5px] font-semibold text-brand-700 hover:underline">Open <ArrowUpRight size={12} /></Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="divide-y divide-[#f1eef8] lg:hidden">
          {topicAnalysis.map((topic) => (
            <div key={topic.category} className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11.5px] font-semibold text-ink-900">{topic.title}</p>
                  <p className="mt-1 text-[9.5px] text-ink-500">{topic.subtitle}</p>
                </div>
                <span className="status-pill bg-[#e5f7ee] text-[#237a53]">Reviewed</span>
              </div>
              <p className="mt-2 text-[9.5px] text-ink-500">{topic.articles.length === 1 ? '1 reviewed article' : `${topic.articles.length} reviewed articles`}</p>
              <Link href={topic.href} className="btn btn-soft mt-3 h-8 w-full text-[9.5px]">Open care topic</Link>
            </div>
          ))}
        </div>
      </section>

      <section className="admin-card p-4 sm:p-5">
        <div className="flex items-center gap-2">
          <HeartPulse size={16} className="text-brand-600" />
          <div>
            <h2 className="text-[13px] font-bold text-ink-900">Symptoms & moods tracked</h2>
            <p className="mt-0.5 text-[9.5px] text-ink-500">All private Cycle Tracker inputs available for product analysis.</p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          {SYMPTOM_GROUPS.map((group) => (
            <div key={group.title} className="rounded-xl border border-[#f0edf8] bg-white p-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[10.5px] font-bold text-ink-900">{group.title}</p>
                <span className="rounded-full bg-[#f1ecfb] px-2 py-0.5 text-[9px] font-semibold text-[#5426a4]">{group.options.length}</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {group.options.map((option) => (
                  <span key={option.id} className="rounded-full bg-[#faf8ff] px-2 py-1 text-[9px] text-ink-600">{option.label}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.55fr_1fr]">
        <section className="admin-card p-4 sm:p-5">
          <h2 className="text-[13px] font-bold text-ink-900">User Engagement</h2>
          <div className="mt-5 flex h-[210px] items-end gap-2 border-b border-[#eeeaf7] px-1 sm:gap-4">
            {engagementSeries.map((item) => (
              <div key={item.label} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                <span className="text-[9px] text-ink-500">{(item.value / 1000).toFixed(1)}k</span>
                <div className="w-full max-w-[42px] rounded-t-lg bg-gradient-to-t from-[#5426a4] to-[#9b74e8]" style={{ height: `${Math.round((item.value / maxEngagement) * 150)}px` }} />
                <span className="text-[9px] text-ink-500">{item.label}</span>
              </div>
            ))}
          </div>
        </section>
        <section className="admin-card p-4 sm:p-5">
          <h2 className="text-[13px] font-bold text-ink-900">Top Services</h2>
          <div className="mt-5 space-y-4">
            {topServices.map((service) => (
              <div key={service.label}>
                <div className="mb-1.5 flex items-center justify-between"><span className="text-[10.5px] text-ink-700">{service.label}</span><span className="text-[10px] font-semibold text-ink-500">{service.value}%</span></div>
                <div className="h-2 overflow-hidden rounded-full bg-[#eeeaf7]"><div className="h-full rounded-full bg-gradient-to-r from-[#5426a4] to-[#9b74e8]" style={{ width: `${service.value}%` }} /></div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="admin-card p-4 sm:p-5">
        <div className="flex items-center gap-2"><Sparkles size={16} className="text-brand-600" /><h2 className="text-[13px] font-bold text-ink-900">Module Usage</h2></div>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {moduleUsage.map((mod) => (
            <div key={mod.label} className="rounded-xl border border-[#f0edf8] bg-white p-3 text-center">
              <p className="text-[13px] font-bold text-ink-900">{mod.value}%</p>
              <p className="mt-1 text-[9.5px] text-ink-500">{mod.label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
