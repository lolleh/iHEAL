'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { KeyRound, UserX, UserCheck } from 'lucide-react';
import RainboShell from '../RainboShell';
import { RAINBO_CENTERS } from '@/lib/rainbo/types';
import type { RainboRole, RainboUser } from '@/lib/rainbo/types';
import { currentRainboUser, getRainboActivity, getRainboUsers, hashValue, logActivity, saveRainboUsers, uid, nowIso } from '@/lib/rainbo/store';
import { Toast } from '@/components/ui';

export default function RainboUsersPage() {
  const [me, setMe] = useState<RainboUser | null>(null);
  const [users, setUsers] = useState<RainboUser[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [form, setForm] = useState({ fullName: '', username: '', password: '', role: 'center' as RainboRole, centerId: RAINBO_CENTERS[0].id });
  useEffect(() => { setMe(currentRainboUser()); setUsers(getRainboUsers()); }, []);
  if (!me) return null;
  if (me.role !== 'admin') return <RainboShell title="Users" subtitle="Admin only"><div className="rounded-xl bg-white p-4 border">Access denied.</div></RainboShell>;
  const activity = getRainboActivity();

  async function createUser(e: FormEvent) {
    e.preventDefault();
    if (form.role === 'admin') return;
    const exists = users.some((u) => u.username.toLowerCase() === form.username.trim().toLowerCase());
    if (exists) { setToast('Username already exists'); return; }
    const center = RAINBO_CENTERS.find((c) => c.id === form.centerId)!;
    const user: RainboUser = {
      id: uid('rbu'), fullName: form.fullName.trim(), username: form.username.trim().toLowerCase(),
      passwordHash: await hashValue(form.password), role: form.role, district: center.district, center: center.name,
      active: true, createdAt: nowIso(), updatedAt: nowIso(),
    };
    const next = [user, ...users];
    setUsers(next); saveRainboUsers(next);
    logActivity(me!, 'created_user', 'rainbo_user', user.id, `${user.role} ${user.username}`);
    setForm({ fullName: '', username: '', password: '', role: 'center', centerId: RAINBO_CENTERS[0].id });
    setToast('Account created');
  }

  async function resetPassword(id: string) {
    const pw = prompt('Enter new password for this user:');
    if (!pw) return;
    const next = users.map((u) => u.id === id ? { ...u, passwordHash: '', updatedAt: nowIso() } : u);
    // need async map; do simple
    const updated: RainboUser[] = [];
    for (const u of users) {
      if (u.id === id) { updated.push({ ...u, passwordHash: await hashValue(pw), updatedAt: nowIso() }); logActivity(me!, 'reset_password', 'rainbo_user', u.id, u.username); }
      else updated.push(u);
    }
    setUsers(updated); saveRainboUsers(updated); setToast('Password reset');
  }

  function toggleActive(id: string) {
    const next = users.map((u) => u.id === id ? { ...u, active: !u.active, updatedAt: nowIso() } : u);
    setUsers(next); saveRainboUsers(next);
    const target = next.find((u) => u.id === id);
    if (target) logActivity(me!, target.active ? 'reactivated_user' : 'deactivated_user', 'rainbo_user', target.id, target.username);
    setToast('Account updated');
  }

  return (
    <RainboShell title="User Management" subtitle="Create and manage Rainbo staff accounts">
      <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
        <form onSubmit={createUser} className="rounded-2xl bg-white p-4 border border-[#ece8f6] shadow-sm space-y-3">
          <h2 className="text-[13px] font-bold text-ink-900">Create account</h2>
          <input className="w-full rounded-xl border border-[#ddd6ee] bg-white px-3 py-2.5 text-[12px] text-ink-900 outline-none focus:border-[#7c52e6] focus:ring-2 focus:ring-[#7c52e6]/20" placeholder="Full name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} required />
          <input className="w-full rounded-xl border border-[#ddd6ee] bg-white px-3 py-2.5 text-[12px] text-ink-900 outline-none focus:border-[#7c52e6] focus:ring-2 focus:ring-[#7c52e6]/20" placeholder="Username" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} required />
          <input className="w-full rounded-xl border border-[#ddd6ee] bg-white px-3 py-2.5 text-[12px] text-ink-900 outline-none focus:border-[#7c52e6] focus:ring-2 focus:ring-[#7c52e6]/20" placeholder="Temporary password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
          <select className="w-full rounded-xl border border-[#ddd6ee] bg-white px-3 py-2.5 text-[12px] text-ink-900 outline-none focus:border-[#7c52e6] focus:ring-2 focus:ring-[#7c52e6]/20" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as RainboRole })}>
            <option value="center">Center User</option>
            <option value="field">Field Staff</option>
          </select>
          <select className="w-full rounded-xl border border-[#ddd6ee] bg-white px-3 py-2.5 text-[12px] text-ink-900 outline-none focus:border-[#7c52e6] focus:ring-2 focus:ring-[#7c52e6]/20" value={form.centerId} onChange={(e) => setForm({ ...form, centerId: e.target.value as typeof form.centerId })}>
            {RAINBO_CENTERS.map((c) => <option key={c.id} value={c.id}>{c.name} — {c.district}</option>)}
          </select>
          <button type="submit" className="btn btn-primary w-full">Create account</button>
        </form>

        <div className="space-y-4">
          <div className="rounded-2xl bg-white p-4 border border-[#ece8f6] shadow-sm overflow-x-auto">
            <h2 className="text-[13px] font-bold text-ink-900 mb-3">Staff accounts</h2>
            <table className="w-full text-[11px] min-w-[640px]">
              <thead><tr className="text-left text-ink-500 border-b"><th className="py-2 pr-2">Name</th><th className="py-2 pr-2">Role</th><th className="py-2 pr-2">Centre</th><th className="py-2 pr-2">Status</th><th className="py-2">Actions</th></tr></thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id} className="border-b border-[#f1edf8]">
                    <td className="py-2 pr-2"><div className="font-semibold text-ink-900">{u.fullName}</div><div className="text-[9px] text-ink-500">{u.username}</div></td>
                    <td className="py-2 pr-2 capitalize">{u.role}</td>
                    <td className="py-2 pr-2">{u.center}</td>
                    <td className="py-2 pr-2"><span className={`px-2 py-1 rounded-full text-[9px] font-semibold ${u.active ? 'bg-[#e5f7ee] text-[#237a53]' : 'bg-[#fde7ef] text-[#b52a58]'}`}>{u.active ? 'Active' : 'Deactivated'}</span></td>
                    <td className="py-2"><div className="flex gap-2">
                      {u.role !== 'admin' && <button className="btn btn-soft h-7 px-2 text-[9px]" onClick={() => resetPassword(u.id)}><KeyRound size={12} /> Reset</button>}
                      {u.role !== 'admin' && <button className="btn btn-soft h-7 px-2 text-[9px]" onClick={() => toggleActive(u.id)}>{u.active ? <><UserX size={12} /> Deactivate</> : <><UserCheck size={12} /> Reactivate</>}</button>}
                    </div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="rounded-2xl bg-white p-4 border border-[#ece8f6] shadow-sm">
            <h2 className="text-[13px] font-bold text-ink-900 mb-3">Recent staff activity</h2>
            <div className="space-y-2 max-h-[320px] overflow-auto">
              {activity.slice(0, 20).map((a) => (
                <div key={a.id} className="rounded-xl bg-[#faf8ff] px-3 py-2 text-[10px]"><span className="font-semibold text-ink-800">{a.actorName}</span> <span className="text-ink-500">{a.action} · {a.entityType} {a.details || ''}</span><div className="text-[9px] text-ink-400">{new Date(a.createdAt).toLocaleString()}</div></div>
              ))}
              {activity.length === 0 && <p className="text-[11px] text-ink-500">No activity recorded yet.</p>}
            </div>
          </div>
        </div>
      </div>
      <Toast message={toast} onDone={() => setToast(null)} />
    </RainboShell>
  );
}
