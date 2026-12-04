'use client';

import { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Bot, Send, Sparkles } from 'lucide-react';
import { PhoneShell } from '@/components/PhoneShell';
import { RAINBO_CENTERS } from '@/lib/rainbo/types';
import { RAINBO_AI_SYSTEM_PROMPT, RAINBO_AI_SAFETY, searchRainboKnowledge } from '@/lib/rainbo-ai/knowledge';

type Msg = { id: string; role: 'bot' | 'user'; text: string; options?: string[]; sources?: string[] };

const DISTRICTS = ['Bo','Bombali','Bonthe','Falaba','Kailahun','Kambia','Karene','Kenema','Koinadugu','Kono','Moyamba','Port Loko','Pujehun','Tonkolili','Western Area Rural','Western Area Urban'];
const QUICK = ['Medical treatment', 'Psychosocial care', 'Legal & referral support', 'Economic empowerment', 'Emergency help', 'Choose another district'];

function safetyPrefix(input: string) {
  const q = input.toLowerCase();
  if (/(immediate danger|danger now|being attacked|kill me|threatening me|unsafe right now|emergency)/.test(q)) {
    return 'If you are in immediate danger, try to move to a safer place if possible without increasing risk and contact emergency services or a trusted person now. In Sierra Leone you can call 999 or 112. For SGBV support, call 116 (published, subject to availability).\n\n';
  }
  return '';
}

function boundaryAnswer(input: string): string | null {
  const q = input.toLowerCase();
  if (/(diagnos|prescrib|dosage|what medicine|which drug)/.test(q)) return RAINBO_AI_SAFETY.refusal_templates.medical_diagnosis;
  if (/(guarantee|will i win|sure outcome|definitive legal advice)/.test(q)) return RAINBO_AI_SAFETY.refusal_templates.legal_advice;
  return null;
}

function botReply(input: string, district: string | null): { text: string; options?: string[]; nextDistrict?: string | null; sources?: string[] } {
  const q = input.trim();
  const lower = q.toLowerCase();
  const pickedDistrict = DISTRICTS.find(d => lower === d.toLowerCase() || lower.includes(d.toLowerCase()));
  if (pickedDistrict) {
    const centers = RAINBO_CENTERS.filter(c => c.district === pickedDistrict);
    const hasCenter = centers.length > 0;
    const centerText = hasCenter ? centers.map(c => `• ${c.name}`).join('\n') : '• No physical Rainbo Centre is confirmed in this district from verified data. Call 116 (subject to availability) to confirm the nearest pathway.';
    return {
      text: `Thank you. I can share support options for ${pickedDistrict}.\n\nNearest Rainbo centre(s)/pathway:\n${centerText}\n\nRainbo services (published free):\n• Medical treatment - free, confidential care for survivors.\n• Psychosocial care - counselling and emotional support.\n• Legal & referral support - reports/certificates, court monitoring assistance, referrals.\n• Economic empowerment - recovery and livelihood referral pathways (availability varies).\n\nI can provide information and referrals, but I’m not a doctor, lawyer, or counsellor. What do you need help with?`,
      options: QUICK,
      nextDistrict: pickedDistrict,
      sources: ['Organisational knowledge', 'Referral directory']
    };
  }
  if (lower.includes('another district') || lower.includes('change district')) {
    return { text: 'Where are you chatting from? Please select your district so I can share the nearest verified support options.', options: DISTRICTS, nextDistrict: null };
  }
  const boundary = boundaryAnswer(q);
  if (boundary) return { text: safetyPrefix(q) + boundary, options: district ? QUICK : DISTRICTS, sources: ['Safety config'] };

  const hits = searchRainboKnowledge(q, district, 2);
  if (hits.length > 0) {
    const answer = hits.map(h => h.answer).join('\n\n');
    return {
      text: safetyPrefix(q) + answer + '\n\nIf you need, I can help you find the nearest Rainbo Centre or referral pathway. Call 116 (subject to availability) or +232 76 900 611 / +232 72 247 800.',
      options: district ? QUICK : DISTRICTS,
      sources: Array.from(new Set(hits.map(h => h.category)))
    };
  }
  return {
    text: safetyPrefix(q) + `I can help with Rainbo Initiative information and referrals. ${district ? `You selected ${district}. ` : ''}I can share general guidance on medical treatment, psychosocial care, legal/referral support, and economic empowerment. I’m not a medical, legal, or mental health professional. Please tell me your district or question, or call 116 (subject to availability).`,
    options: district ? QUICK : DISTRICTS,
    sources: ['System prompt']
  };
}

export default function RainboAIPage() {
  const [district, setDistrict] = useState<string | null>(null);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Msg[]>([
    { id: 'w1', role: 'bot', text: 'Hello, I am Rainbo AI. I provide survivor-centred information and referrals for SGBV support in Sierra Leone. I am not a doctor, lawyer, counsellor, police officer, or caseworker.\n\nIf you are in immediate danger, call 999/112 or seek safety now. For SGBV support, you can call 116 (published, subject to availability).\n\nWhere are you chatting from? Please select your district.', options: DISTRICTS, sources: ['System prompt'] },
  ]);
  const endRef = useRef<HTMLDivElement>(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  function send(text: string) {
    const value = text.trim();
    if (!value) return;
    const user: Msg = { id: `u-${Date.now()}`, role: 'user', text: value };
    const reply = botReply(value, district);
    if (reply.nextDistrict !== undefined) setDistrict(reply.nextDistrict);
    const bot: Msg = { id: `b-${Date.now()}`, role: 'bot', text: reply.text, options: reply.options, sources: reply.sources };
    setMessages((m) => [...m, user, bot]);
    setInput('');
  }

  return (
    <PhoneShell statusTone="light">
      <div className="flex h-full flex-col bg-[#f8f7fd]">
        <div className="px-4 pt-3 pb-3 bg-white border-b border-[#ece8f6]">
          <div className="flex items-center gap-3">
            <Link href="/home" className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f4f0fc] text-[#5426a4]"><ArrowLeft size={16} /></Link>
            <div className="flex-1 min-w-0">
              <p className="text-[14px] font-bold text-ink-900 flex items-center gap-1.5"><Sparkles size={14} className="text-[#7c52e6]" /> Rainbo AI</p>
              <p className="text-[10px] text-ink-500">Grounded info & referral assistant</p>
            </div>
            <div className="h-9 w-9 rounded-full bg-[#ece7fd] flex items-center justify-center text-[#5426a4]"><Bot size={18} /></div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
          <div className="rounded-xl bg-[#fff7fa] border border-[#f6dce5] p-3 text-[10px] text-ink-600">
            <p className="font-semibold text-[#8f2452]">Safety notice</p>
            <p className="mt-1">Information and referrals only. Not a doctor, lawyer, counsellor, police, or caseworker. In emergency call 999/112. SGBV hotline 116 (subject to availability).</p>
          </div>
          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[88%] rounded-2xl px-3.5 py-3 text-[11.5px] leading-relaxed whitespace-pre-line shadow-sm ${m.role === 'user' ? 'bg-[#5426a4] text-white rounded-br-md' : 'bg-white text-ink-800 border border-[#ece8f6] rounded-bl-md'}`}>
                {m.text}
                {m.sources && m.sources.length > 0 && <p className="mt-2 text-[9px] text-ink-400">Grounded: {m.sources.join(', ')}</p>}
                {m.options && m.options.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {m.options.map((o) => (
                      <button key={o} type="button" onClick={() => send(o)} className="rounded-full bg-[#f4f0fc] px-2.5 py-1.5 text-[10px] font-semibold text-[#5426a4] hover:bg-[#e9e0fb]">{o}</button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          <div ref={endRef} />
        </div>

        <div className="p-3 bg-white border-t border-[#ece8f6]">
          <div className="flex gap-2">
            <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') send(input); }} placeholder="Ask about services or support..." className="flex-1 rounded-xl border border-[#ddd6ee] bg-white px-3 py-2.5 text-[12px] outline-none focus:border-[#7c52e6]" />
            <button type="button" onClick={() => send(input)} className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#5426a4] text-white"><Send size={16} /></button>
          </div>
          <p className="mt-2 text-[9px] text-ink-500 text-center">For emergencies, call <a href="tel:116" className="font-semibold text-[#5426a4]">116</a> or <a href="tel:999" className="font-semibold text-[#5426a4]">999</a>.</p>
        </div>
      </div>
    </PhoneShell>
  );
}
