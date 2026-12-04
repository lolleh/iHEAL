'use client';

import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { useParams } from 'next/navigation';
import RainboShell from '../../RainboShell';
import { currentRainboUser, getAppReferrals, getRainboForms, logActivity, saveRainboForms, uid, nowIso } from '@/lib/rainbo/store';
import type { RainboFormType, RainboReferralForm, RainboServiceType, RainboUser } from '@/lib/rainbo/types';
import type { ReferralRow } from '@/lib/types';
import { Toast } from '@/components/ui';

const FORM_LABELS: Record<RainboFormType, string> = { healthcare: 'Healthcare (Medical Screening)', legal: 'Legal Aid', counselling: 'Counselling', gbv: 'GBV Response' };

function defaultData(type: RainboFormType) {
  const common = { client_present: 'yes', consent_obtained: 'yes', notes: '' };
  if (type === 'healthcare') return { ...common, vital_signs: '', injuries_observed: '', sti_screening: '', emergency_care: '', treatment_plan: '', follow_up_date: '' };
  if (type === 'legal') return { ...common, case_type: '', incident_summary: '', legal_advice: '', referral_to_police: 'no', court_support: 'no', next_steps: '' };
  if (type === 'counselling') return { ...common, presenting_issue: '', emotional_state: '', support_provided: '', risk_assessment: '', session_plan: '', follow_up_date: '' };
  return { ...common, gbv_type: '', immediate_danger: 'no', safety_plan: '', medical_referral: 'no', legal_referral: 'no', psychosocial_referral: 'no', response_actions: '' };
}

function canAccessForm(user: RainboUser, type: RainboFormType) {
  if (user.role === 'admin' || user.role === 'center') return true;
  return user.role === 'field' && type === 'gbv';
}

export default function RainboReferralDetailPage() {
  const params = useParams<{ id: string }>();
  const id = decodeURIComponent(params.id);
  const [me, setMe] = useState<RainboUser | null>(null);
  const [referral, setReferral] = useState<ReferralRow | null>(null);
  const [forms, setForms] = useState<RainboReferralForm[]>([]);
  const [active, setActive] = useState<RainboFormType>('healthcare');
  const [data, setData] = useState<Record<string, string>>(defaultData('healthcare') as Record<string, string>);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const u = currentRainboUser(); setMe(u);
    const r = getAppReferrals().find((x) => String(x.reference) === id) ?? null; setReferral(r);
    const f = getRainboForms().filter((x) => String(x.referralReference) === id); setForms(f);
    if (u?.role === 'field') { setActive('gbv'); setData(defaultData('gbv') as Record<string, string>); }
  }, [id]);

  const availableForms = useMemo(() => (['healthcare', 'legal', 'counselling', 'gbv'] as RainboFormType[]).filter((t) => me ? canAccessForm(me, t) : false), [me]);
  useEffect(() => { setData(defaultData(active) as Record<string, string>); }, [active]);

  if (!me) return <RainboShell title="Referral"><div className="rounded-xl bg-white p-4 border">Loading…</div></RainboShell>;
  if (!referral) return <RainboShell title="Referral"><div className="rounded-xl bg-white p-4 border text-[12px] text-ink-600">Referral not found. It may be a field referral record; field referrals are listed on the Referrals page.</div></RainboShell>;
  if (me.role !== 'admin' && me.role !== 'center' && me.role !== 'field') return <RainboShell title="Referral"><div className="rounded-xl bg-white p-4 border">Access denied.</div></RainboShell>;

  function save(e: FormEvent) {
    e.preventDefault();
    const serviceByForm: Record<RainboFormType, RainboServiceType> = { healthcare: 'Healthcare', legal: 'Legal', counselling: 'Counselling', gbv: 'GBV Response' };
    const row: RainboReferralForm = {
      id: uid('form'), referralId: referral!.id, referralReference: referral!.reference, formType: active, service: serviceByForm[active],
      clientName: referral!.user_name, district: '', center: me!.center, staffId: me!.id, staffName: me!.fullName, staffRole: me!.role,
      createdAt: nowIso(), updatedAt: nowIso(), data,
    };
    const next = [row, ...getRainboForms()];
    saveRainboForms(next);
    setForms(next.filter((x) => String(x.referralReference) === id));
    logActivity(me!, 'completed_form', 'rainbo_form', row.id, `${FORM_LABELS[active]} for ${referral!.reference}`);
    setToast(`${FORM_LABELS[active]} form saved`);
  }

  function field(label: string, key: string, type: 'text' | 'textarea' | 'select' = 'text', options?: string[]) {
    const value = String(data[key] ?? '');
    return (
      <label className="block">
        <span className="mb-1 block text-[10px] font-semibold text-ink-600">{label}</span>
        {type === 'textarea' ? <textarea className="w-full rounded-xl border border-[#ddd6ee] bg-white px-3 py-2.5 text-[12px] text-ink-900 outline-none focus:border-[#7c52e6] focus:ring-2 focus:ring-[#7c52e6]/20 min-h-[80px]" value={value} onChange={(e) => setData({ ...data, [key]: e.target.value })} /> :
         type === 'select' ? <select className="w-full rounded-xl border border-[#ddd6ee] bg-white px-3 py-2.5 text-[12px] text-ink-900 outline-none focus:border-[#7c52e6] focus:ring-2 focus:ring-[#7c52e6]/20" value={value} onChange={(e) => setData({ ...data, [key]: e.target.value })}>{(options || []).map((o) => <option key={o} value={o}>{o}</option>)}</select> :
         <input className="w-full rounded-xl border border-[#ddd6ee] bg-white px-3 py-2.5 text-[12px] text-ink-900 outline-none focus:border-[#7c52e6] focus:ring-2 focus:ring-[#7c52e6]/20" value={value} onChange={(e) => setData({ ...data, [key]: e.target.value })} />}
      </label>
    );
  }

  return (
    <RainboShell title={`Referral ${referral.reference}`} subtitle={`${referral.user_name} · ${referral.service}`}>
      <div className="grid gap-6 xl:grid-cols-[360px_1fr]">
        <div className="rounded-2xl bg-white p-4 border border-[#ece8f6] shadow-sm space-y-2 text-[11px]">
          <h2 className="text-[13px] font-bold text-ink-900">Referral details</h2>
          <p><span className="text-ink-500">Client:</span> <span className="font-semibold">{referral.user_name}</span></p>
          <p><span className="text-ink-500">Service:</span> <span className="font-semibold">{referral.service}</span></p>
          <p><span className="text-ink-500">Provider:</span> <span className="font-semibold">{referral.provider_name}</span></p>
          <p><span className="text-ink-500">Status:</span> <span className="font-semibold">{referral.status}</span></p>
          <p><span className="text-ink-500">Contact:</span> <span className="font-semibold">{referral.contact_value}</span></p>
          {referral.notes && <p><span className="text-ink-500">Notes:</span> {referral.notes}</p>}
          <div className="pt-3 border-t">
            <p className="text-[10px] font-semibold text-ink-500 mb-2">Completed forms</p>
            {forms.map((f) => <div key={f.id} className="rounded-lg bg-[#faf8ff] px-2.5 py-2 mb-2"><div className="font-semibold text-ink-800">{FORM_LABELS[f.formType]}</div><div className="text-[9px] text-ink-500">{f.staffName} · {new Date(f.createdAt).toLocaleString()}</div></div>)}
            {forms.length === 0 && <p className="text-[10px] text-ink-500">No forms completed yet.</p>}
          </div>
        </div>

        <form onSubmit={save} className="rounded-2xl bg-white p-4 border border-[#ece8f6] shadow-sm">
          <div className="flex flex-wrap gap-2 mb-4">
            {availableForms.map((t) => <button key={t} type="button" onClick={() => setActive(t)} className={`px-3 py-2 rounded-full text-[10px] font-semibold ${active === t ? 'bg-[#5426a4] text-white' : 'bg-[#f4f0fc] text-ink-600'}`}>{FORM_LABELS[t]}</button>)}
          </div>
          <h2 className="text-[13px] font-bold text-ink-900 mb-3">{FORM_LABELS[active]} Form</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {field('Client present', 'client_present', 'select', ['yes', 'no'])}
            {field('Consent obtained', 'consent_obtained', 'select', ['yes', 'no'])}
            {active === 'healthcare' && <>
              {field('Vital signs', 'vital_signs')}
              {field('Injuries observed', 'injuries_observed', 'textarea')}
              {field('STI screening', 'sti_screening')}
              {field('Emergency care provided', 'emergency_care', 'textarea')}
              {field('Treatment plan', 'treatment_plan', 'textarea')}
              {field('Follow-up date', 'follow_up_date', 'text')}
            </>}
            {active === 'legal' && <>
              {field('Case type', 'case_type')}
              {field('Incident summary', 'incident_summary', 'textarea')}
              {field('Legal advice provided', 'legal_advice', 'textarea')}
              {field('Referral to police', 'referral_to_police', 'select', ['no', 'yes'])}
              {field('Court support needed', 'court_support', 'select', ['no', 'yes'])}
              {field('Next steps', 'next_steps', 'textarea')}
            </>}
            {active === 'counselling' && <>
              {field('Presenting issue', 'presenting_issue', 'textarea')}
              {field('Emotional state', 'emotional_state')}
              {field('Support provided', 'support_provided', 'textarea')}
              {field('Risk assessment', 'risk_assessment', 'textarea')}
              {field('Session plan', 'session_plan', 'textarea')}
              {field('Follow-up date', 'follow_up_date')}
            </>}
            {active === 'gbv' && <>
              {field('Type of GBV', 'gbv_type')}
              {field('Immediate danger', 'immediate_danger', 'select', ['no', 'yes'])}
              {field('Safety plan', 'safety_plan', 'textarea')}
              {field('Medical referral', 'medical_referral', 'select', ['no', 'yes'])}
              {field('Legal referral', 'legal_referral', 'select', ['no', 'yes'])}
              {field('Psychosocial referral', 'psychosocial_referral', 'select', ['no', 'yes'])}
              {field('Response actions', 'response_actions', 'textarea')}
            </>}
            <div className="sm:col-span-2">{field('Additional notes', 'notes', 'textarea')}</div>
          </div>
          <button type="submit" className="btn btn-primary mt-4">Save {FORM_LABELS[active]} form</button>
        </form>
      </div>
      <Toast message={toast} onDone={() => setToast(null)} />
    </RainboShell>
  );
}
