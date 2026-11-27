'use client';

import { useEffect } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Toast({ message, onDone }: { message: string | null; onDone?: () => void }) {
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(() => onDone?.(), 3200);
    return () => clearTimeout(t);
  }, [message, onDone]);
  if (!message) return null;
  return (
    <div className="toast" role="status" aria-live="polite">
      <CheckCircle2 size={17} className="text-emerald-300" />
      {message}
    </div>
  );
}

export function Sheet({
  open,
  onClose,
  title,
  children,
  eyebrow,
  floating = false,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  eyebrow?: string;
  floating?: boolean;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className={cn('z-[100] overflow-hidden', floating ? 'fixed inset-0' : 'absolute inset-0')} role="dialog" aria-modal="true" aria-label={title}>
      <button
        type="button"
        className="absolute inset-0 bg-[#180c37]/45 backdrop-blur-[2px] animate-fade-in"
        aria-label="Close"
        onClick={onClose}
      />
      <div
        className={cn(
          'mx-auto bg-white shadow-[0_-20px_60px_-20px_rgba(24,12,55,0.45)] animate-[sheet-up_0.28s_cubic-bezier(0.2,0.8,0.2,1)_both] max-h-[86%] overflow-y-auto no-scrollbar',
          floating
            ? 'fixed inset-0 m-auto h-fit w-[min(92vw,520px)] rounded-[26px] px-5 pb-6 pt-4 sm:px-6'
            : 'absolute inset-x-0 bottom-0 w-full max-w-full rounded-t-[26px] px-4 pb-[calc(22px+env(safe-area-inset-bottom))] pt-3 sm:px-5',
        )}
      >
        <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-[#e7e2f2]" />
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            {eyebrow && <p className="eyebrow mb-1">{eyebrow}</p>}
            <h2 className="text-[17px] font-bold tracking-tight text-ink-900">{title}</h2>
          </div>
          <button type="button" className="icon-btn -mr-2 text-ink-500 hover:bg-[#f4f1fb]" onClick={onClose} aria-label="Close">
            <X size={19} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Segmented<T extends string>({
  options,
  value,
  onChange,
  className,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}) {
  return (
    <div className={cn('segmented no-scrollbar', className)} role="tablist">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="tab"
          aria-selected={value === option.value}
          data-active={value === option.value}
          className="segmented-item"
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

const TONES: Record<string, string> = {
  pink: 'bg-[#fde7ef] text-[#e93b74]',
  blue: 'bg-[#e3effd] text-[#3b82f6]',
  green: 'bg-[#e3f4ea] text-[#2fa36b]',
  amber: 'bg-[#fdf1da] text-[#e0961f]',
  violet: 'bg-[#eee7fb] text-[#7b4bc9]',
  purple: 'bg-[#ece7fd] text-[#5b2bb5]',
};

export function IconBadge({
  children,
  tone = 'violet',
  size = 46,
  className,
}: {
  children: React.ReactNode;
  tone?: keyof typeof TONES | string;
  size?: number;
  className?: string;
}) {
  return (
    <span
      className={cn('flex shrink-0 items-center justify-center rounded-full', TONES[tone] ?? TONES.violet, className)}
      style={{ width: size, height: size }}
    >
      {children}
    </span>
  );
}

export function SectionTitle({
  title,
  action,
  className,
}: {
  title: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('mb-3 flex items-end justify-between gap-3', className)}>
      <h2 className="text-[15px] font-bold tracking-tight text-ink-900">{title}</h2>
      {action}
    </div>
  );
}

export function Accordion({
  items,
}: {
  items: { question: string; answer: string }[];
}) {
  return (
    <div className="space-y-2.5">
      {items.map((item) => (
        <details key={item.question} className="group card overflow-hidden px-4 py-3.5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-[12.5px] font-semibold text-ink-900 marker:hidden">
            {item.question}
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600 transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="mt-2.5 text-[11.5px] leading-relaxed text-ink-500">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

export function Toggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
  label: string;
  description?: string;
}) {
  return (
    <label className="flex cursor-pointer items-start justify-between gap-3 py-3">
      <span className="min-w-0">
        <span className="block text-[12.5px] font-semibold text-ink-900">{label}</span>
        {description && <span className="mt-0.5 block text-[10.5px] leading-relaxed text-ink-500">{description}</span>}
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative mt-0.5 h-6 w-11 shrink-0 rounded-full transition-colors',
          checked ? 'bg-brand-600' : 'bg-[#ded9ec]',
        )}
      >
        <span
          className={cn(
            'absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform',
            checked ? 'translate-x-[22px]' : 'translate-x-0.5',
          )}
        />
      </button>
    </label>
  );
}

export function Button({
  children,
  className,
  variant = 'primary',
  ...props
}: {
  children: React.ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary' | 'soft' | 'ghost' | 'white' | 'danger';
}) {
  const variantStyles: Record<string, string> = {
    primary: 'btn btn-primary',
    secondary: 'btn btn-ghost',
    soft: 'btn btn-soft',
    ghost: 'btn btn-ghost',
    white: 'btn btn-white',
    danger: 'btn btn-danger',
  };

  const baseClasses = cn(variantStyles[variant] ?? variantStyles.primary, className);

  return <button type="button" className={baseClasses} {...props}>{children}</button>;
}
