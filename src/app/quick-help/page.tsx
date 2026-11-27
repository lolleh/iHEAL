'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Shield, Phone, MapPin, CalendarDays } from 'lucide-react';
import { PhoneShell } from '@/components/PhoneShell';
import { ScreenHeader } from '@/components/ScreenHeader';
import { BottomNav } from '@/components/BottomNav';
import { Sheet, Toast } from '@/components/ui';

export default function QuickHelpPage() {
  const [action, setAction] = useState<'emergency' | 'counselling' | 'shelter' | 'legal'>('emergency');
  const [open, setOpen] = useState(false);

  const emergencyActions = [
    { label: 'Call Police (999)', icon: Phone, href: 'tel:999', color: '#b52a58' },
    { label: 'Call Emergency (112)', icon: Phone, href: 'tel:112', color: '#3b82f6' },
  ];

  const serviceActions = [
    { label: 'Counselling Centre', icon: Shield, phone: '+232 76 000 103', href: '/find-support?category=Counselling' },
    { label: 'Safe House Makeni', icon: Shield, phone: '+232 76 000 107', href: '/find-support?category=Shelter' },
    { label: 'Legal Aid Centre', icon: Shield, phone: '+232 76 000 102', href: '/find-support?category=Legal' },
  ];

  const quickLinks = [
    { label: 'Cycle Tracker', icon: CalendarDays, href: '/cycle' },
    { label: 'My Rights', icon: Shield, href: '/rights' },
    { label: 'Find a Service', icon: MapPin, href: '/find-support' },
  ];

  return (
    <PhoneShell statusTone="dark">
      <ScreenHeader
        title="Quick Help"
        backHref="/home"
        right={null}
      />
      <div className="app-scroll bg-white">
        <div className="px-4 pb-6 pt-4">
          <div className="mb-4">
            <h2 className="text-[15px] font-bold tracking-tight text-ink-900">
              Need Help Right Now?
            </h2>
            <p className="mt-1 text-[10.5px] text-ink-500">
              If you are in immediate danger, call 999 or 112 now. This app cannot send emergency responders.
            </p>
          </div>

          <div className="space-y-3">
            {/* Emergency actions */}
            <div className="bg-[#fde7ef] border-l-4 border-[#e93b74] rounded-xl p-4 mb-3">
              <h3 className="text-[12px] font-bold text-[#e93b74] mb-2">Emergency</h3>
              <div className="flex flex-col gap-2">
                {emergencyActions.map((a) => (
                  <button
                    key={a.label}
                    type="button"
                    className="flex items-center gap-2.5 rounded-[12px] px-4 py-2.5 text-[11px] font-medium transition-colors"
                    style={{ color: a.color, background: a.color === '#b52a58' ? '#fde7ef' : '#e3effd' }}
                    onClick={() => {
                      window.location.href = a.href;
                      setOpen(false);
                    }}
                  >
                    <a.icon size={16} />
                    {a.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Service contacts */}
            {serviceActions.map((s) => (
              <div
                key={s.label}
                className="card card-press rounded-xl px-4 py-3 transition-transform hover:transform-y-[-1px] border-b border-[#f2f0f8]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 h-8 w-8 rounded-lg bg-brand-50 flex items-center justify-center">
                    <s.icon size={18} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[12px] font-semibold text-ink-900">{s.label}</h3>
                    <p className="text-[9.5px] text-ink-500">{s.phone}</p>
                  </div>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="shrink-0">
                    <path d="M9 18l6-6-6-6m3 6l6-6-6 6" />
                  </svg>
                  <a
                    href={s.href}
                    className="text-[9px] text-brand-600 hover:underline"
                  >
                    Get support
                  </a>
                </div>
              </div>
            ))}

            {/* Quick links */}
            <div className="mt-4 pt-3 border-t border-[#f6e3c8]">
              <h3 className="text-[11px] font-bold text-ink-700 mb-2">Quick Links</h3>
              <div className="grid grid-cols-2 gap-2">
                {quickLinks.map((l) => (
                  <Link
                    key={l.label}
                    href={l.href}
                    className="flex items-center gap-2.5 rounded-[10px] px-3 py-2 text-[9.5px] text-ink-700 hover:bg-brand-50 transition-colors"
                  >
                    <span className="h-4 w-4 rounded-full items-center justify-center">
                      <l.icon size={16} />
                    </span>
                    <span>{l.label}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <BottomNav />
    </PhoneShell>
  );
}