'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { MessageCircle, Send, ShieldCheck } from 'lucide-react';
import { Sheet } from '@/components/ui';
import { formatDate } from '@/lib/utils';
import type { ProviderRow } from '@/lib/types';

type ChatMessage = {
  id: string;
  from: 'me' | 'provider';
  text: string;
  at: string;
};

function loadMessages(providerId: number): ChatMessage[] {
  try {
    const all = JSON.parse(localStorage.getItem('iheal_messages') ?? '{}');
    return Array.isArray(all[providerId]) ? all[providerId] : [];
  } catch {
    return [];
  }
}

function saveMessages(providerId: number, messages: ChatMessage[]) {
  try {
    const all = JSON.parse(localStorage.getItem('iheal_messages') ?? '{}');
    localStorage.setItem('iheal_messages', JSON.stringify({ ...(all || {}), [providerId]: messages }));
  } catch {
    localStorage.setItem('iheal_messages', JSON.stringify({ [providerId]: messages }));
  }
}

export function ProviderChat({
  provider,
  open,
  onClose,
  floating = false,
}: {
  provider: ProviderRow | null;
  open: boolean;
  onClose: () => void;
  floating?: boolean;
}) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState('');

  useEffect(() => {
    if (provider && open) setMessages(loadMessages(provider.id));
  }, [provider, open]);

  if (!provider) return null;

  const online = provider.is_online === 1;

  function appendMessage(message: ChatMessage) {
    if (!provider) return;
    const providerId = provider.id;
    setMessages((current) => {
      const next = [...current, message];
      saveMessages(providerId, next);
      return next;
    });
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!provider || !draft.trim()) return;
    const text = draft.trim();
    setDraft('');
    appendMessage({
      id: `msg-${Date.now()}`,
      from: 'me',
      text,
      at: new Date().toISOString(),
    });
    if (online) {
      window.setTimeout(() => {
        appendMessage({
          id: `msg-${Date.now()}-reply`,
          from: 'provider',
          text: 'Thank you for your message. A member of our team will reply to you shortly.',
          at: new Date().toISOString(),
        });
      }, 900);
    }
  }

  return (
    <Sheet open={open} onClose={onClose} floating={floating} title={online ? 'Chat with provider' : 'Leave a message'} eyebrow={provider.name}>
      <div className="px-1">
        <div className="flex items-center gap-2 rounded-xl bg-[#faf8ff] p-3">
          <span className={`h-2.5 w-2.5 rounded-full ${online ? 'bg-[#2fa36b]' : 'bg-[#a9a2bd]'}`} />
          <div className="min-w-0 flex-1">
            <p className="text-[10.5px] font-semibold text-ink-900">{online ? 'Online now' : 'Offline'}</p>
            <p className="text-[9px] text-ink-500">
              {online
                ? `${provider.category} · usually replies quickly`
                : `Last seen ${formatDate(provider.last_seen, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}`}
            </p>
          </div>
          <MessageCircle size={16} className="text-brand-600" />
        </div>

        {!online && (
          <p className="mt-3 rounded-xl bg-[#fff7e8] px-3 py-2.5 text-[10px] leading-relaxed text-[#8a5a13]">
            This provider is not online. Leave a message and they will see it when they return.
          </p>
        )}

        <div className="mt-3 h-[260px] space-y-2 overflow-y-auto rounded-xl border border-[#eeeaf8] bg-[#fcfbff] p-3">
          {messages.length === 0 && (
            <p className="py-10 text-center text-[10.5px] leading-relaxed text-ink-500">
              {online ? 'Send a message to start the conversation.' : 'Leave your message below.'}
            </p>
          )}
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.from === 'me' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[82%] rounded-2xl px-3 py-2 text-[10.5px] leading-relaxed ${
                message.from === 'me' ? 'bg-brand-700 text-white' : 'bg-white text-ink-700 shadow-sm'
              }`}>
                <p>{message.text}</p>
                <p className={`mt-1 text-[8px] ${message.from === 'me' ? 'text-white/70' : 'text-ink-400'}`}>
                  {new Date(message.at).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={onSubmit} className="mt-3 flex gap-2">
          <input
            className="input min-w-0 flex-1"
            aria-label={online ? 'Message' : 'Offline message'}
            placeholder={online ? 'Type your message…' : 'Leave a message…'}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            required
          />
          <button type="submit" className="btn btn-primary shrink-0 px-4" aria-label="Send message">
            <Send size={15} />
          </button>
        </form>
        <p className="mt-2 flex items-center justify-center gap-1.5 text-[9px] text-ink-500">
          <ShieldCheck size={12} className="text-[#2fa36b]" /> Messages stay on this device in this demo.
        </p>
      </div>
    </Sheet>
  );
}
