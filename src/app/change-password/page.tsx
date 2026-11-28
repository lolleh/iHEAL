'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, LockKeyhole, ShieldCheck } from 'lucide-react';
import { PhoneShell } from '@/components/PhoneShell';
import { ScreenHeader } from '@/components/ScreenHeader';
import { Toast } from '@/components/ui';

type Field = 'current' | 'new' | 'confirm';

const FIELDS: { key: Field; label: string; placeholder: string }[] = [
  { key: 'current', label: 'Current password', placeholder: 'Enter current password' },
  { key: 'new', label: 'New password', placeholder: 'Enter new password' },
  { key: 'confirm', label: 'Confirm password', placeholder: 'Repeat new password' },
];

export default function ChangePasswordPage() {
  const router = useRouter();
  const [form, setForm] = useState<Record<Field, string>>({ current: '', new: '', confirm: '' });
  const [visible, setVisible] = useState<Record<Field, boolean>>({ current: false, new: false, confirm: false });
  const [error, setError] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError('');
    if (!form.current || !form.new || !form.confirm) {
      setError('Please complete all three password fields.');
      return;
    }
    if (form.new !== form.confirm) {
      setError('New password and confirmation do not match.');
      return;
    }
    if (form.new.length < 8) {
      setError('Use at least 8 characters for your new password.');
      return;
    }
    if (form.new === form.current) {
      setError('Choose a new password that is different from your current one.');
      return;
    }
    setToast('Password updated successfully');
    setTimeout(() => router.push('/more'), 900);
  }

  return (
    <PhoneShell statusTone="dark">
      <ScreenHeader title="Change Password" backHref="/more" />
      <div className="app-scroll bg-white">
        <div className="px-5 pb-8 pt-4">
          <div className="card mb-5 flex items-center gap-3 p-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <LockKeyhole size={19} />
            </span>
            <div>
              <p className="text-[12px] font-semibold text-ink-900">Account security</p>
              <p className="mt-0.5 text-[10px] leading-relaxed text-ink-500">Choose a password you have not used before.</p>
            </div>
          </div>

          <form onSubmit={onSubmit} className="space-y-4">
            {FIELDS.map((field) => (
              <div key={field.key}>
                <label className="label" htmlFor={field.key}>{field.label}</label>
                <div className="flex items-center gap-2">
                  <input
                    id={field.key}
                    type={visible[field.key] ? 'text' : 'password'}
                    value={form[field.key]}
                    onChange={(event) => setForm({ ...form, [field.key]: event.target.value })}
                    placeholder={field.placeholder}
                    className="input h-[46px] flex-1"
                    required
                  />
                  <button
                    type="button"
                    className="icon-btn shrink-0 text-ink-500"
                    aria-label={visible[field.key] ? `Hide ${field.label}` : `Show ${field.label}`}
                    onClick={() => setVisible({ ...visible, [field.key]: !visible[field.key] })}
                  >
                    {visible[field.key] ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>
            ))}

            {error && (
              <p className="rounded-xl bg-[#fde7ef] px-3.5 py-2.5 text-[10.5px] leading-relaxed text-[#b52a58]" role="alert">
                {error}
              </p>
            )}

            <button type="submit" className="btn btn-primary h-[46px] w-full text-[11px]">
              Update Password
            </button>
          </form>

          <p className="mt-5 flex items-center justify-center gap-1.5 text-[9.5px] leading-relaxed text-ink-500">
            <ShieldCheck size={12} className="text-[#2fa36b]" /> Use a strong password you have not shared elsewhere.
          </p>
        </div>
      </div>
      <Toast message={toast} onDone={() => setToast(null)} />
    </PhoneShell>
  );
}
