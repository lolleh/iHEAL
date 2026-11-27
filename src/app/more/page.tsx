'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Calendar, Eye, MapPin, Shield, Sun, UserRound, X } from 'lucide-react';
import { PhoneShell } from '@/components/PhoneShell';
import { ScreenHeader } from '@/components/ScreenHeader';
import { BottomNav } from '@/components/BottomNav';
import { Accordion, Sheet, Toast, Toggle } from '@/components/ui';

export default function MorePage() {
  const [name, setName] = useState('Fatmata');
  const [email, setEmail] = useState('fatmata@iheal.sl');
  const [phone, setPhone] = useState('+232 76 111 231');
  const [logoutOpen, setLogoutOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [changePasswordOpen, setChangePasswordOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [notificationSettings, setNotificationSettings] = useState<Record<string, string>>({
    notifications_sensitive: 'off',
  });
  const [changePassword, setChangePassword] = useState({
    current: '',
    new: '',
    confirm: '',
  });
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('iheal_name');
    if (stored) setName(stored.split(' ')[0]);
    const storedEmail = localStorage.getItem('iheal_email');
    if (storedEmail) setEmail(storedEmail);
  }, []);

  const toggleNotification = (key: string) => {
    setNotificationSettings((current) => ({
      ...current,
      [key]: current[key] === 'on' ? 'off' : 'on',
    }));
  };

  return (
    <PhoneShell statusTone="dark">
      <ScreenHeader
        title="More"
        backHref="/home"
        right={null}
      />
      <div className="app-scroll bg-white">
        <div className="px-4 pb-6 pt-4">
          {/* User profile */}
          <div className="mb-4 border-b border-[#f6e3c8] pb-3">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-brand-50 flex items-center justify-center">
                <UserRound size={24} className="text-brand-600" />
              </div>
              <div>
                <p className="text-[13px] font-semibold text-ink-900">{name}</p>
                <p className="text-[10px] text-ink-500">{email}</p>
              </div>
            </div>
          </div>

          {/* Quick action tiles */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <Link
              href="/cycle"
              className="rounded-xl bg-[#fde7ef] p-4 transition-transform hover:transform-y-[-2px] border border-[#fde7ef]"
            >
              <span className="h-6 w-6 items-center justify-center rounded-full bg-[#fde7ef] text-[#e93b74]">
                <Calendar size={20} />
              </span>
              <div>
                <p className="text-[11px] font-medium text-ink-900">Cycle Tracker</p>
                <p className="text-[9px] text-ink-400">Track your period and predict next</p>
              </div>
            </Link>

            <Link
              href="/find-support"
              className="rounded-xl bg-[#e3effd] p-4 transition-transform hover:transform-y-[-2px] border border-[#e3effd]"
            >
              <span className="h-6 w-6 items-center justify-center rounded-full bg-[#e3effd] text-[#3b82f6]">
                <MapPin size={20} />
              </span>
              <div>
                <p className="text-[11px] font-medium text-ink-900">Find Support</p>
                <p className="text-[9px] text-ink-400">Verified services near you</p>
              </div>
            </Link>

            <Link
              href="/rights"
              className="rounded-xl bg-[#eee7fb] p-4 transition-transform hover:transform-y-[-2px] border border-[#eee7fb]"
            >
              <span className="h-6 w-6 items-center justify-center rounded-full bg-[#eee7fb] text-[#7b4bc9]">
                <Shield size={20} />
              </span>
              <div>
                <p className="text-[11px] font-medium text-ink-900">Rights & Legal</p>
                <p className="text-[9px] text-ink-400">Know your rights</p>
              </div>
            </Link>

            <Link
              href="/feel-better"
              className="rounded-xl bg-[#e3f4ea] p-4 transition-transform hover:transform-y-[-2px] border border-[#e3f4ea]"
            >
              <span className="h-6 w-6 items-center justify-center rounded-full bg-[#e3f4ea] text-[#2fa36b]">
                <Sun size={20} />
              </span>
              <div>
                <p className="text-[11px] font-medium text-ink-900">Feel Better</p>
                <p className="text-[9px] text-ink-400">Coping tools & support</p>
              </div>
            </Link>
          </div>

          {/* Settings section */}
          <div className="mb-4 border-b border-[#f6e3c8] pb-3">
            <h3 className="text-[11px] font-semibold text-ink-700 mb-3">Account</h3>
            <div className="space-y-2">
              <button
                type="button"
                className="w-full flex items-center justify-between rounded-xl px-4 py-2.5 text-[11px] font-medium text-ink-700 hover:text-brand-700 transition-colors"
                onClick={() => setChangePasswordOpen(true)}
              >
                Change Password
              </button>
              <button
                type="button"
                className="w-full flex items-center justify-between rounded-xl px-4 py-2.5 text-[11px] font-medium text-ink-700 hover:text-brand-700 transition-colors"
                onClick={() => setNotificationsOpen(true)}
              >
                Notifications
              </button>
              <button
                type="button"
                className="w-full flex items-center justify-between rounded-xl px-4 py-2.5 text-[11px] font-medium text-ink-700 hover:text-brand-700 transition-colors"
                onClick={() => setPrivacyOpen(true)}
              >
                Privacy & Safety
              </button>
              <button
                type="button"
                className="w-full flex items-center justify-between rounded-xl px-4 py-2.5 text-[11px] font-medium text-ink-700 hover:text-brand-700 transition-colors"
                onClick={() => setLogoutOpen(true)}
              >
                Log Out
              </button>
            </div>
          </div>

          {/* Change Password Sheet */}
          <Sheet
            open={changePasswordOpen}
            onClose={() => setChangePasswordOpen(false)}
            title="Change Password"
            eyebrow="Account security"
          >
            <form
              className="space-y-4 p-4"
              onSubmit={(e) => {
                e.preventDefault();
                const { current, new: newPass, confirm } = changePassword;
                if (newPass !== confirm) {
                  setToast('Passwords do not match');
                  return;
                }
                // In a real app, verify current password and update
                setChangePasswordOpen(false);
                setToast('Password updated successfully');
              }}
            >
              <div>
                <label className="label text-[10px] text-ink-700 mb-1">Current password</label>
                <div className="flex items-center gap-2">
                  <input
                    type={showCurrentPassword ? 'text' : 'password'}
                    value={changePassword.current}
                    onChange={(e) => setChangePassword({ ...changePassword, current: e.target.value })}
                    className="input flex-1 h-[42px]"
                    aria-label="Current password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword((v) => !v)}
                    className="icon-btn text-ink-400 text-xs"
                  >
                    {showCurrentPassword ? <X size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="label text-[10px] text-ink-700 mb-1">New password</label>
                <div className="flex items-center gap-2">
                  <input
                    type={showNewPassword ? 'text' : 'password'}
                    value={changePassword.new}
                    onChange={(e) => setChangePassword({ ...changePassword, new: e.target.value })}
                    className="input flex-1 h-[42px]"
                    aria-label="New password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword((v) => !v)}
                    className="icon-btn text-ink-400 text-xs"
                  >
                    {showNewPassword ? <X size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="label text-[10px] text-ink-700 mb-1">Confirm password</label>
                <div className="flex items-center gap-2">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={changePassword.confirm}
                    onChange={(e) => setChangePassword({ ...changePassword, confirm: e.target.value })}
                    className="input flex-1 h-[42px]"
                    aria-label="Confirm password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((v) => !v)}
                    className="icon-btn text-ink-400 text-xs"
                  >
                    {showConfirmPassword ? <X size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>

              <button type="submit" className="btn btn-primary w-full text-[11px]">
                Update Password
              </button>
            </form>
          </Sheet>

          {/* Notifications Sheet */}
          <Sheet
            open={notificationsOpen}
            onClose={() => setNotificationsOpen(false)}
            title="Notifications"
            eyebrow="Sensitive topics"
          >
            <p className="text-[12px] leading-relaxed text-ink-500 mb-4">
              Sensitive notifications are off by default. You will only receive messages you have chosen to receive, and they will
              never mention abuse, reproductive health or legal support.
            </p>
            <div className="grid grid-cols-1 gap-1 min-[520px]:grid-cols-2 min-[520px]:gap-3">
              <Toggle
                checked={notificationSettings.notifications_sensitive === 'on'}
                onChange={(v) => toggleNotification('notifications_sensitive')}
                label="Sensitive topic alerts"
                description="Receive alerts about safety, reproductive health and legal updates"
              />
              <Toggle
                checked={false}
                onChange={() => {}}
                label="Daily summary"
                description="Morning summary of new content"
              />
            </div>
            <button type="button" className="btn btn-primary mt-4 w-full text-[11px]">
              Save Settings
            </button>
          </Sheet>

          {/* Privacy Sheet */}
          <Sheet
            open={privacyOpen}
            onClose={() => setPrivacyOpen(false)}
            title="Privacy & Safety"
            eyebrow="Your data, your control"
          >
            <p className="text-[11px] leading-relaxed text-ink-500 mb-4">
              Your cycle data, saved articles and preferences stay on your device. iHEAL does not track your activity or share
              data with third parties. Read our full privacy policy in More → Privacy Policy.
            </p>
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
                  'In More → Settings → Change Password, or clear cycle data from the Cycle Tracker. Account data can be removed by contacting support.',
              },
            ]} />
            <button type="button" className="btn btn-soft mt-4 w-full text-[10px]">
              Read Full Privacy Policy
            </button>
          </Sheet>

          {/* Logout confirmation */}
          <Sheet
            open={logoutOpen}
            onClose={() => setLogoutOpen(false)}
            title="Log Out?"
            eyebrow="Confirm sign out"
          >
            <p className="text-[11px] leading-relaxed text-ink-500 mb-4">
              Are you sure you want to log out? Your session will end and you'll need to sign in again to access saved data.
            </p>
            <div className="flex flex-col gap-2 min-[360px]:flex-row min-[360px]:gap-3">
              <button
                type="button"
                className="flex-1 btn btn-ghost text-[10px]"
                onClick={() => setLogoutOpen(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="flex-1 btn btn-danger text-[10px]"
                onClick={() => {
                  localStorage.removeItem('iheal_name');
                  localStorage.removeItem('iheal_email');
                  setName('Fatmata');
                  setEmail('fatmata@iheal.sl');
                  setLogoutOpen(false);
                  // In real app: destroySession and redirect
                  setTimeout(() => window.location.href = '/login', 300);
                }}
              >
                Log Out
              </button>
            </div>
          </Sheet>
        </div>
      </div>

      <Toast message={toast} onDone={() => setToast(null)} />
      <BottomNav />
    </PhoneShell>
  );
}