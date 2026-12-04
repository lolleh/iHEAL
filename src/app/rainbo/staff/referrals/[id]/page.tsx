'use client';

import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { useParams } from 'next/navigation';
import RainboShell from '../../RainboShell';
import { currentRainboUser, getRainboForms, getReferredClient, logActivity, saveRainboForms, uid, nowIso } from '@/lib/rainbo/store';
import type { RainboFormType, RainboReferralForm, RainboServiceType, RainboUser, ReferredClient } from '@/lib/rainbo/types';
import { Toast } from '@/components/ui';

const FORM_LABELS: Record<RainboFormType, string> = {
  medical: 'Medical treatment',
  psychosocial: 'Psychosocial care',
  legal: 'Legal & referral support',
  economic: 'Economic empowerment',
  gbv: 'GBV Response',
  healthcare: 'Medical treatment',
  counselling: 'Psychosocial care',
};

const FORM_DESCRIPTIONS: Record<RainboFormType, string> = {
  medical: 'Free, confidential medical care for survivors of sexual and gender-based violence.',
  psychosocial: 'Counselling and emotional support delivered with a survivor-centred approach.',
  legal: 'Help connecting survivors to legal, protection and other essential services.',
  economic: 'Support that helps survivors rebuild confidence and move forward in recovery.',
  gbv: 'GBV screening and response support.',
  healthcare: 'Free, confidential medical care for survivors of sexual and gender-based violence.',
  counselling: 'Counselling and emotional support delivered with a survivor-centred approach.',
};

function defaultData(type: RainboFormType) {
  const common = { client_present: 'yes', consent_obtained: 'yes', notes: '' };
  if (type === 'medical' || type === 'healthcare') return { ...common, injury_assessment: '', sti_hiv_screening: '', emergency_contraception: '', treatment_provided: '', referral_needed: 'no', follow_up_date: '' };
  if (type === 'psychosocial' || type === 'counselling') return { ...common, presenting_issue: '', emotional_state: '', counselling_provided: '', risk_assessment: '', referral_needed: 'no', follow_up_date: '' };
  if (type === 'legal') return { ...common, case_type: '', incident_summary: '', legal_advice: '', referral_to_police: 'no', court_support: 'no', referral_agency: '', next_steps: '' };
  if (type === 'economic') return { ...common, current_needs: '', livelihood_support: '', skills_training: '', cash_or_material_support: 'no', referral_partner: '', empowerment_plan: '' };
  return { ...common, gbv_type: '', immediate_danger: 'no', safety_plan: '', medical_referral: 'no', legal_referral: 'no', psychosocial_referral: 'no', response_actions: '' };
}

function canAccessForm(user: RainboUser, type: RainboFormType) {
  if (user.role === 'admin' || user.role === 'center') return ['medical', 'psychosocial', 'legal', 'economic'].includes(type);
  return user.role === 'field' && type === 'gbv';
}

function serviceForForm(type: RainboFormType): RainboServiceType {
  if (type === 'medical' || type === 'healthcare') return 'Healthcare';
  if (type === 'psychosocial' || type === 'counselling') return 'Counselling';
  if (type === 'legal') return 'Legal';
  if (type === 'economic') return 'Economic Empowerment';
  return 'GBV Response';
}

export default function RainboReferralDetailPage() {
  const params = useParams<{ id: string }>();
  const id = decodeURIComponent(params.id);
  const [me, setMe] = useState<RainboUser | null>(null);
  const [client, setClient] = useState<ReferredClient | null>(null);
  const [forms, setForms] = useState<RainboReferralForm[]>([]);
  const [active, setActive] = useState<RainboFormType>('medical');
  const [data, setData] = useState<Record<string, string>>(defaultData('medical') as Record<string, string>);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const u = currentRainboUser(); setMe(u);
    if (u) {
      setClient(getReferredClient(u, id));
      setForms(getRainboForms().filter((x) => String(x.referralReference) === id));
      if (u.role === 'field') { setActive('gbv'); setData(defaultData('gbv') as Record<string, string>); }
    }
  }, [id]);

  const availableForms = useMemo(() => (['medical', 'psychosocial', 'legal', 'economic', 'gbv'] as RainboFormType[]).filter((t) => me ? canAccessForm(me, t) : false), [me]);
  useEffect(() => { setData(defaultData(active) as Record<string, string>); }, [active]);

  if (!me) return <RainboShell title="Referral"><div className="rounded-xl bg-white p-4 border">Loading…</div></RainboShell>;
  if (!client) return <RainboShell title="Referral"><div className="rounded-xl bg-white p-4 border text-[12px] text-ink-600">Client not found or not in your district scope.</div></RainboShell>;

  function save(e: FormEvent) {
    e.preventDefault();
    const row: RainboReferralForm = {
      id: uid('form'), referralId: client!.reference, referralReference: client!.reference, formType: active, service: serviceForForm(active),
      clientName: client!.clientName, district: client!.district, center: me!.center, staffId: me!.id, staffName: me!.fullName, staffRole: me!.role,
      createdAt: nowIso(), updatedAt: nowIso(), data,
    };
    const next = [row, ...getRainboForms()];
    saveRainboForms(next);
    setForms(next.filter((x) => String(x.referralReference) === id));
    logActivity(me!, 'completed_form', 'rainbo_form', row.id, `${FORM_LABELS[active]} for ${client!.reference}`);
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
    <RainboShell title={`Client ${client.reference}`} subtitle={`${client.clientName} · ${client.district}`}>
      <div className="grid gap-6 xl:grid-cols-[360px_1fr]">
        <div className="rounded-2xl bg-white p-4 border border-[#ece8f6] shadow-sm space-y-2 text-[11px]">
          <h2 className="text-[13px] font-bold text-ink-900">Referred client</h2>
          <p><span className="text-ink-500">Client:</span> <span className="font-semibold">{client.clientName}</span></p>
          <p><span className="text-ink-500">District:</span> <span className="font-semibold">{client.district}</span></p>
          <p><span className="text-ink-500">Centre:</span> <span className="font-semibold">{client.center}</span></p>
          <p><span className="text-ink-500">Service:</span> <span className="font-semibold">{client.service}</span></p>
          <p><span className="text-ink-500">Contact:</span> <span className="font-semibold">{client.contact}</span></p>
          <p><span className="text-ink-500">Source:</span> <span className="font-semibold capitalize">{client.source}</span></p>
          {client.notes && <p><span className="text-ink-500">Notes:</span> {client.notes}</p>}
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
          <h2 className="text-[13px] font-bold text-ink-900">{FORM_LABELS[active]}</h2>
          <p className="text-[10px] text-ink-500 mb-3">{FORM_DESCRIPTIONS[active]}</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {field('Client present', 'client_present', 'select', ['yes', 'no'])}
            {field('Consent obtained', 'consent_obtained', 'select', ['yes', 'no'])}
            {(active === 'medical' || active === 'healthcare') && <>
              {field('Injury/physical assessment', 'injury_assessment', 'textarea')}
              {field('STI/HIV screening/referral', 'sti_hiv_screening', 'textarea')}
              {field('Emergency contraception/pregnancy care', 'emergency_contraception', 'textarea')}
              {field('Treatment provided', 'treatment_provided', 'textarea')}
              {field('Referral needed', 'referral_needed', 'select', ['no', 'yes'])}
              {field('Follow-up date', 'follow_up_date')}
            </>}
            {(active === 'psychosocial' || active === 'counselling') && <>
              {field('Presenting issue', 'presenting_issue', 'textarea')}
              {field('Emotional state', 'emotional_state')}
              {field('Counselling/support provided', 'counselling_provided', 'textarea')}
              {field('Risk assessment', 'risk_assessment', 'textarea')}
              {field('Referral needed', 'referral_needed', 'select', ['no', 'yes'])}
              {field('Follow-up date', 'follow_up_date')}
            </>}
            {active === 'legal' && <>
              {field('Case type', 'case_type')}
              {field('Incident summary', 'incident_summary', 'textarea')}
              {field('Legal advice/support provided', 'legal_advice', 'textarea')}
              {field('Referral to police/FSU', 'referral_to_police', 'select', ['no', 'yes'])}
              {field('Court support needed', 'court_support', 'select', ['no', 'yes'])}
              {field('Referral agency', 'referral_agency')}
              <div className="sm:col-span-2">{field('Next steps', 'next_steps', 'textarea')}</div>
            </>}
            {active === 'economic' && <>
              {field('Current needs', 'current_needs', 'textarea')}
              {field('Livelihood support provided', 'livelihood_support', 'textarea')}
              {field('Skills/training referral', 'skills_training', 'textarea')}
              {field('Cash/material support', 'cash_or_material_support', 'select', ['no', 'yes'])}
              {field('Referral partner', 'referral_partner')}
              <div className="sm:col-span-2">{field('Empowerment/recovery plan', 'empowerment_plan', 'textarea')}</div>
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
