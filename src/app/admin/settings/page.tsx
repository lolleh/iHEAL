'use client';

import { useMemo } from 'react';
import { getSettings } from '@/lib/data';
import { Toggle } from '@/components/ui';

export default function AdminSettingsPage() {
  const settings = useMemo(() => getSettings(), []);

  return (
    <div className="mx-auto w-full max-w-[1100px] space-y-4">
      <div>
        <h1 className="text-[21px] font-bold tracking-tight text-ink-900">Settings</h1>
        <p className="mt-1 text-[11px] text-ink-500">Manage app details, languages and safety contacts.</p>
      </div>

      <section className="admin-card p-4 sm:p-5">
        <h2 className="text-[13px] font-semibold text-ink-900">App Information</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <p className="mb-1.5 text-[10px] text-ink-500">App Name</p>
            <input type="text" value={settings.app_name || ''} onChange={() => {}} className="admin-input h-10" readOnly />
          </div>
          <div>
            <p className="mb-1.5 text-[10px] text-ink-500">Tagline</p>
            <input type="text" value={settings.tagline || ''} onChange={() => {}} className="admin-input h-10" readOnly />
          </div>
        </div>
      </section>

      <section className="admin-card p-4 sm:p-5">
        <h2 className="text-[13px] font-semibold text-ink-900">Languages</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <p className="mb-1.5 text-[10px] text-ink-500">Default Language</p>
            <select className="admin-input h-10"><option>English</option><option>Krio</option></select>
          </div>
          <div>
            <p className="mb-1.5 text-[10px] text-ink-500">Available Languages</p>
            <input type="text" className="admin-input h-10" value="English,Krio" readOnly />
          </div>
        </div>
      </section>

      <section className="admin-card p-4 sm:p-5">
        <h2 className="text-[13px] font-semibold text-ink-900">Emergency Contacts</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <p className="mb-1.5 text-[10px] text-ink-500">Police</p>
            <input type="text" value={settings.emergency_police || ''} onChange={() => {}} className="admin-input h-10" readOnly />
          </div>
          <div>
            <p className="mb-1.5 text-[10px] text-ink-500">Ambulance</p>
            <input type="text" value={settings.emergency_ambulance || ''} onChange={() => {}} className="admin-input h-10" readOnly />
          </div>
          <div>
            <p className="mb-1.5 text-[10px] text-ink-500">Support Line</p>
            <input type="text" value={settings.support_line || ''} onChange={() => {}} className="admin-input h-10" readOnly />
          </div>
        </div>
      </section>

      <section className="admin-card p-4 sm:p-5">
        <h2 className="text-[13px] font-semibold text-ink-900">Notifications</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Toggle checked={settings.notifications_sensitive === 'on'} onChange={() => {}} label="Sensitive topic alerts" description="Receive alerts about safety, reproductive health and legal updates" />
          <Toggle checked={false} onChange={() => {}} label="Daily summary" description="Morning summary of new content" />
        </div>
        <button className="btn btn-primary mt-4 h-9 w-full text-[10.5px]">Save Settings</button>
      </section>
    </div>
  );
}
