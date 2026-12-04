'use client';

import { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Bot, Send, Sparkles } from 'lucide-react';
import { PhoneShell } from '@/components/PhoneShell';
import { RAINBO_CENTERS } from '@/lib/rainbo/types';

type Msg = { id: string; role: 'bot' | 'user'; text: string; options?: string[] };

const DISTRICTS = [...new Set(RAINBO_CENTERS.map(c => c.district))];
const SERVICES = [
  { key: 'Medical treatment', desc: 'Free medical examination, treatment, emergency care, and referrals.' },
  { key: 'Psychosocial care', desc: 'Confidential counselling, emotional support, and trauma-informed care.' },
  { key: 'Legal & referral support', desc: 'Legal advice, case referral, and support navigating justice services.' },
  { key: 'Economic empowerment', desc: 'Referrals and support pathways for skills, livelihoods, and recovery.' },
];

function centerForDistrict(district: string) {
  return RAINBO_CENTERS.filter(c => c.district === district);
}

function botReply(input: string, district: string | null): { text: string; options?: string[]; nextDistrict?: string | null } {
  const q = input.toLowerCase();
  const pickedDistrict = DISTRICTS.find(d => q === d.toLowerCase() || q.includes(d.toLowerCase()));
  if (pickedDistrict) {
    const centers = centerForDistrict(pickedDistrict);
    return {
      text: `In ${pickedDistrict}, Rainbo Initiative can support you with:\n\n${SERVICES.map(s => `• ${s.key}: ${s.desc}`).join('\n')}\n\nNearest Rainbo centre(s):\n${centers.map(c => `• ${c.name}`).join('\n')}\n\nYou can call the toll-free helpline 599 or visit Find Support for more local services.`,
      options: ['Medical treatment', 'Psychosocial care', 'Legal & referral support', 'Economic empowerment', 'Choose another district'],
      nextDistrict: pickedDistrict,
    };
  }
  if (q.includes('another district') || q.includes('change district') || q.includes('where are you')) {
    return { text: 'Where are you chatting from? Please select a Rainbo Initiative supported district:', options: DISTRICTS, nextDistrict: null };
  }
  if (q.includes('medical')) return { text: `Medical treatment: ${SERVICES[0].desc}${district ? `\n\nIn ${district}, you can visit: ${centerForDistrict(district).map(c=>c.name).join(', ')}.` : '\n\nTell me your district so I can point you to the nearest Rainbo centre.'}`, options: district ? ['Psychosocial care','Legal & referral support','Economic empowerment','Choose another district'] : DISTRICTS };
  if (q.includes('psychosocial') || q.includes('counsel')) return { text: `Psychosocial care: ${SERVICES[1].desc}${district ? `\n\nIn ${district}, you can visit: ${centerForDistrict(district).map(c=>c.name).join(', ')}.` : '\n\nTell me your district so I can point you to the nearest Rainbo centre.'}`, options: district ? ['Medical treatment','Legal & referral support','Economic empowerment','Choose another district'] : DISTRICTS };
  if (q.includes('legal') || q.includes('referral')) return { text: `Legal & referral support: ${SERVICES[2].desc}${district ? `\n\nIn ${district}, you can visit: ${centerForDistrict(district).map(c=>c.name).join(', ')}.` : '\n\nTell me your district so I can point you to the nearest Rainbo centre.'}`, options: district ? ['Medical treatment','Psychosocial care','Economic empowerment','Choose another district'] : DISTRICTS };
  if (q.includes('economic') || q.includes('empower')) return { text: `Economic empowerment: ${SERVICES[3].desc}${district ? `\n\nIn ${district}, contact: ${centerForDistrict(district).map(c=>c.name).join(', ')} for referral pathways.` : '\n\nTell me your district so I can point you to the nearest Rainbo centre.'}`, options: district ? ['Medical treatment','Psychosocial care','Legal & referral support','Choose another district'] : DISTRICTS };
  if (q.includes('hello') || q.includes('hi') || q.includes('help') || q.includes('support')) return { text: 'I can help you find Medical treatment, Psychosocial care, Legal & referral support, and Economic empowerment. Where are you chatting from?', options: DISTRICTS };
  return { text: `I can help with Rainbo Initiative services: Medical treatment, Psychosocial care, Legal & referral support, and Economic empowerment.${district ? ` You selected ${district}.` : ''} Where are you chatting from?`, options: district ? ['Medical treatment','Psychosocial care','Legal & referral support','Economic empowerment','Choose another district'] : DISTRICTS };
}

export default function RainboAIPage() {
  const [district, setDistrict] = useState<string | null>(null);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Msg[]>([
    { id: 'w1', role: 'bot', text: 'Hello, I am Rainbo AI 🌸\n\nI am here to help you quickly find the support and services you need. I can guide you on Medical treatment, Psychosocial care, Legal & referral support, and Economic empowerment.\n\nWhere are you chatting from? Please select your district below.', options: DISTRICTS },
  ]);
  const endRef = useRef<HTMLDivElement>(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  function send(text: string) {
    const value = text.trim();
    if (!value) return;
    const user: Msg = { id: `u-${Date.now()}`, role: 'user', text: value };
    const reply = botReply(value, district);
    if (reply.nextDistrict !== undefined) setDistrict(reply.nextDistrict);
    const bot: Msg = { id: `b-${Date.now()}`, role: 'bot', text: reply.text, options: reply.options };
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
              <p className="text-[10px] text-ink-500">Confidential support navigator</p>
            </div>
            <div className="h-9 w-9 rounded-full bg-[#ece7fd] flex items-center justify-center text-[#5426a4]"><Bot size={18} /></div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[88%] rounded-2xl px-3.5 py-3 text-[11.5px] leading-relaxed whitespace-pre-line shadow-sm ${m.role === 'user' ? 'bg-[#5426a4] text-white rounded-br-md' : 'bg-white text-ink-800 border border-[#ece8f6] rounded-bl-md'}`}>
                {m.text}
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
          <p className="mt-2 text-[9px] text-ink-500 text-center">For emergencies, call toll-free <a href="tel:599" className="font-semibold text-[#5426a4]">599</a>.</p>
        </div>
      </div>
    </PhoneShell>
  );
}
