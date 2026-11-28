'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import { PhoneShell } from '@/components/PhoneShell';
import { ScreenHeader } from '@/components/ScreenHeader';
import { Accordion } from '@/components/ui';

export default function PrivacyPage() {
  const router = useRouter();

  return (
    <PhoneShell statusTone="dark">
      <ScreenHeader title="Privacy & Safety" backHref="/more" />
      <div className="app-scroll flex h-full flex-col bg-white">
        <div className="px-5 pb-8 pt-4">
          <div className="card mb-5 flex items-center gap-3 p-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <ShieldCheck size={19} />
            </span>
            <div>
              <p className="text-[12px] font-semibold text-ink-900">Your data, your control</p>
              <p className="mt-0.5 text-[10px] leading-relaxed text-ink-500">Private by design, on your device.</p>
            </div>
          </div>

          <p className="text-[11.5px] leading-relaxed text-ink-500">
            Your cycle data, saved articles and preferences stay on your device. iHEAL does not track your activity or share data with third parties.
          </p>

          <div className="mt-5">
            <h2 className="mb-2 text-[12px] font-bold text-ink-900">Quick answers</h2>
            <Accordion items={[
              {
                question: 'Data storage',
                answer:
                  'All personal data (cycle records, saved items, journals) is stored locally on this device using secure localStorage. No server copy exists unless you create an account and sign in.',
              },
              {
                question: 'Emergency exit',
                answer:
                  'Use the Quick Help page to quickly navigate away. Consider using a private/incognito browser window if someone may check your device.',
              },
              {
                question: 'Delete all data',
                answer:
                  'Open Change Password from More to manage your account, or clear cycle data from the Cycle Tracker. Account data can be removed by contacting support.',
              },
            ]} />
          </div>

          <div className="mt-6 rounded-2xl bg-[#faf8ff] p-4">
            <h2 className="text-[12px] font-bold text-ink-900">Full privacy policy</h2>
            <p className="mt-2 text-[10.5px] leading-relaxed text-ink-500">
              iHEAL collects only the information you choose to enter. Your details remain on this device unless you submit a referral to a verified provider. We do not sell, rent or share your personal information for advertising.
            </p>
            <p className="mt-2 text-[10.5px] leading-relaxed text-ink-500">
              Referral requests are shared only with the provider you select so they can respond to you. You can clear saved data at any time using your browser settings or the relevant in-app screen.
            </p>
          </div>
        </div>

        <div className="mt-auto grid grid-cols-2 gap-3 px-5 pb-8">
          <button type="button" className="btn btn-ghost h-[46px] text-[11px]" onClick={() => router.push('/more')}>
            Back
          </button>
          <Link href="/quick-help" className="btn btn-primary flex h-[46px] items-center justify-center text-[11px]">
            Quick Help
          </Link>
        </div>
      </div>
    </PhoneShell>
  );
}
