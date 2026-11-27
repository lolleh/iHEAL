import { getDashboardStats, getTopServices, getEngagementSeries } from '@/lib/data';
import { TrendingUp } from 'lucide-react';

export default function AdminDashboardPage() {
  const stats = getDashboardStats();
  const topServices = getTopServices();
  const engagementSeries = getEngagementSeries();
  const maxEngagement = Math.max(...engagementSeries.map((item) => item.value), 1);

  const cards = [
    { label: 'Total Users', value: stats.totalUsers.toLocaleString(), growth: stats.userGrowth },
    { label: 'Referrals', value: stats.totalReferrals.toLocaleString(), growth: stats.referralGrowth },
    { label: 'Service Providers', value: stats.totalProviders.toLocaleString(), growth: stats.providerGrowth },
    { label: 'Reports', value: stats.totalReports.toLocaleString(), growth: stats.reportGrowth },
  ];

  return (
    <div className="mx-auto w-full max-w-[1400px] space-y-5">
      <div>
        <h1 className="text-[21px] font-bold tracking-tight text-ink-900">Dashboard</h1>
        <p className="mt-1 text-[11px] text-ink-500">Overview of platform activity across Sierra Leone.</p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <div key={card.label} className="admin-card p-4 sm:p-5">
            <p className="text-[10.5px] font-medium text-ink-500">{card.label}</p>
            <p className="mt-2 text-[28px] font-bold leading-none text-ink-900">{card.value}</p>
            <p className="mt-2.5 flex items-center gap-1 text-[9.5px] font-semibold text-[#2fa36b]">
              <TrendingUp size={12} /> {card.growth} this month
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.55fr_1fr]">
        <section className="admin-card p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-[13px] font-bold text-ink-900">User Engagement</h2>
              <p className="mt-0.5 text-[9.5px] text-ink-500">Monthly active users</p>
            </div>
            <span className="rounded-full bg-[#f1ecfb] px-2.5 py-1 text-[9px] font-semibold text-[#5426a4]">Jan – Jun</span>
          </div>
          <div className="mt-5 flex h-[210px] items-end gap-2 border-b border-[#eeeaf7] px-1 sm:gap-4">
            {engagementSeries.map((item) => (
              <div key={item.label} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                <span className="text-[9px] font-semibold text-ink-500">{(item.value / 1000).toFixed(1)}k</span>
                <div
                  className="w-full max-w-[42px] rounded-t-lg bg-gradient-to-t from-[#5426a4] to-[#9b74e8] transition-all hover:opacity-85"
                  style={{ height: `${Math.round((item.value / maxEngagement) * 150)}px` }}
                  title={`${item.label}: ${item.value.toLocaleString()} users`}
                />
                <span className="text-[9px] text-ink-500">{item.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="admin-card p-4 sm:p-5">
          <h2 className="text-[13px] font-bold text-ink-900">Top Services</h2>
          <p className="mt-0.5 text-[9.5px] text-ink-500">Most requested this month</p>
          <div className="mt-5 space-y-4">
            {topServices.map((service) => (
              <div key={service.label}>
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="text-[10.5px] font-medium text-ink-700">{service.label}</span>
                  <span className="text-[10px] font-semibold text-ink-500">{service.value}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-[#eeeaf7]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#5426a4] to-[#9b74e8]"
                    style={{ width: `${service.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
