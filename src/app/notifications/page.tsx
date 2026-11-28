'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Bell, ShieldCheck } from 'lucide-react';
import { PhoneShell } from '@/components/PhoneShell';
import { ScreenHeader } from '@/components/ScreenHeader';
import { Toggle, Toast } from '@/components/ui';

export default function NotificationsPage() {
  const router = useRouter();
  const [settings, setSettings] = useState({ sensitive: false, daily: false });
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('iheal_notification_settings');
      if (stored) {
        const parsed = JSON.parse(stored);
        setSettings({ sensitive: Boolean(parsed.sensitive), daily: Boolean(parsed.daily) });
      }
    } catch {
      setSettings({ sensitive: false, daily: false });
    }
  }, []);

  function saveSettings() {
    localStorage.setItem('iheal_notification_settings', JSON.stringify(settings));
    setToast('Notification settings saved');
  }

  return (
    <PhoneShell statusTone="dark">
      <ScreenHeader title="Notifications" backHref="/more" />
      <div className="app-scroll flex h-full flex-col bg-white">
        <div className="px-5 pb-8 pt-4">
          <div className="card mb-5 flex items-center gap-3 p-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <Bell size={19} />
            </span>
            <div>
              <p className="text-[12px] font-semibold text-ink-900">Sensitive topics</p>
              <p className="mt-0.5 text-[10px] leading-relaxed text-ink-500">You choose what appears on this device.</p>
            </div>
          </div>

          <p className="mb-3 text-[11.5px] leading-relaxed text-ink-500">
            Sensitive notifications are off by default. You will only receive messages you have chosen to receive, and they will
            never mention abuse, reproductive health or legal support.
          </p>

          <div className="rounded-2xl border border-[#eeeaf8] bg-white px-4">
            <Toggle
              checked={settings.sensitive}
              onChange={(value) => setSettings({ ...settings, sensitive: value })}
              label="Sensitive topic alerts"
              description="Receive alerts about safety, reproductive health and legal updates"
            />
            <div className="border-t border-[#f1edf9]" />
            <Toggle
              checked={settings.daily}
              onChange={(value) => setSettings({ ...settings, daily: value })}
              label="Daily summary"
              description="Morning summary of new content"
            />
          </div>

          <p className="mt-4 flex items-center justify-center gap-1.5 text-[9.5px] leading-relaxed text-ink-500">
            <ShieldCheck size={12} className="text-[#2fa36b]" /> Notification choices stay private on this device.
          </p>
        </div>

        <div className="mt-auto grid grid-cols-2 gap-3 px-5 pb-8">
          <button type="button" className="btn btn-ghost h-[46px] text-[11px]" onClick={() => router.push('/more')}>
            Back
          </button>
          <button type="button" className="btn btn-primary h-[46px] text-[11px]" onClick={saveSettings}>
            Save Settings
          </button>
        </div>
      </div>
      <Toast message={toast} onDone={() => setToast(null)} />
    </PhoneShell>
  );
}
