'use client';

import { Hand, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ShieldBadge({ size = 120 }: { size?: number }) {
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size * 1.08 }}>
      <svg viewBox="0 0 120 130" width={size} height={size * 1.08} aria-hidden="true">
        <defs>
          <linearGradient id="shieldGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#9a6bea" />
            <stop offset="48%" stopColor="#6b35c8" />
            <stop offset="100%" stopColor="#3c1f8e" />
          </linearGradient>
          <filter id="shieldShadow" x="-30%" y="-20%" width="160%" height="160%">
            <feDropShadow dx="0" dy="7" stdDeviation="7" floodColor="#4b2394" floodOpacity="0.28" />
          </filter>
        </defs>
        <path
          d="M60 3 111 20v42c0 34-21.5 56.4-51 65C30.5 118.4 9 96 9 62V20L60 3Z"
          fill="url(#shieldGrad)"
          filter="url(#shieldShadow)"
        />
        <path
          d="M60 12 102 26v36c0 28.5-17.8 47.4-42 55.2C35.8 109.4 18 90.5 18 62V26L60 12Z"
          fill="none"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1.4"
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center pb-[7%]">
        <Hand size={size * 0.38} strokeWidth={1.7} className="text-white" fill="rgba(255,255,255,0.95)" />
      </span>
    </div>
  );
}

const PINS = [
  { x: 27, y: 38, color: '#f04438', label: 'Health' },
  { x: 57, y: 22, color: '#e93b74', label: 'Legal' },
  { x: 72, y: 48, color: '#2f6fed', label: 'Counselling' },
  { x: 40, y: 58, color: '#2fa36b', label: 'Shelter' },
  { x: 58, y: 66, color: '#f0a32a', label: 'Family planning' },
];

export function MapIllustration({
  className,
  selected,
  onSelect,
}: {
  className?: string;
  selected?: number;
  onSelect?: (index: number) => void;
}) {
  return (
    <div className={cn('map-canvas relative overflow-hidden', className)}>
      <svg viewBox="0 0 400 260" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="400" height="260" fill="#e9e7de" />
        {/* blocks */}
        <g fill="#f4f2e9">
          <rect x="6" y="8" width="74" height="52" rx="3" />
          <rect x="92" y="6" width="66" height="38" rx="3" />
          <rect x="172" y="10" width="58" height="46" rx="3" />
          <rect x="246" y="6" width="70" height="40" rx="3" />
          <rect x="330" y="10" width="64" height="54" rx="3" />
          <rect x="12" y="76" width="56" height="44" rx="3" />
          <rect x="82" y="64" width="46" height="54" rx="3" />
          <rect x="142" y="74" width="62" height="40" rx="3" />
          <rect x="218" y="64" width="52" height="48" rx="3" />
          <rect x="284" y="60" width="52" height="58" rx="3" />
          <rect x="350" y="80" width="46" height="44" rx="3" />
          <rect x="8" y="136" width="60" height="50" rx="3" />
          <rect x="84" y="136" width="54" height="38" rx="3" />
          <rect x="152" y="132" width="52" height="54" rx="3" />
          <rect x="220" y="130" width="62" height="42" rx="3" />
          <rect x="296" y="136" width="46" height="50" rx="3" />
          <rect x="354" y="142" width="42" height="38" rx="3" />
          <rect x="10" y="200" width="56" height="52" rx="3" />
          <rect x="80" y="192" width="52" height="60" rx="3" />
          <rect x="148" y="204" width="58" height="48" rx="3" />
          <rect x="220" y="188" width="46" height="64" rx="3" />
          <rect x="280" y="202" width="60" height="50" rx="3" />
          <rect x="352" y="196" width="44" height="56" rx="3" />
        </g>
        {/* parks */}
        <g fill="#cfe3c2">
          <path d="M118 104c12-16 34-19 46-8 9 8 4 24-10 30-18 8-46-3-36-22Z" />
          <path d="M270 110c10-14 30-12 37-2 7 11-4 25-20 25-13 0-25-12-17-23Z" />
          <path d="M28 202c8-12 24-10 30 0 5 10-4 19-16 19-10 0-19-8-14-19Z" />
        </g>
        {/* water */}
        <path d="M0 244c44-16 78-10 118 6 36 14 84 18 130 4 56-17 101-13 152 0v6H0v-16Z" fill="#c8dff0" />
        {/* roads */}
        <g fill="none" stroke="#ffffff" strokeLinecap="round">
          <path d="M-10 94C60 88 120 104 176 94s112-28 234-14" strokeWidth="10" />
          <path d="M-10 168c56-4 100 14 152 6 54-8 92-28 158-16 38 7 72 6 110 0" strokeWidth="9" />
          <path d="M92 -10c8 44 4 80 20 118 15 37 8 82 2 162" strokeWidth="9" />
          <path d="M260 -10c-6 36 2 68 0 100-2 34-10 80 0 180" strokeWidth="8" />
          <path d="M352 0c-8 38-4 62 4 90 8 27 2 54-4 92-5 33 0 56 8 88" strokeWidth="7" />
        </g>
        <g fill="none" stroke="#f4d384" strokeWidth="2.4" strokeDasharray="7 5" opacity="0.85">
          <path d="M-10 94C60 88 120 104 176 94s112-28 234-14" />
          <path d="M-10 168c56-4 100 14 152 6 54-8 92-28 158-16 38 7 72 6 110 0" />
        </g>
        {/* minor roads */}
        <g fill="none" stroke="#ffffff" strokeWidth="4" opacity="0.9">
          <path d="M12 60h120M160 40h90M272 34h80M30 124h90M140 120h70M242 118h100M20 190h100M142 178h88M250 184h100" />
          <path d="M60 0v60M160 0v30M220 0v60M320 0v40M380 0v60M50 120v60M130 120v60M210 120v50M290 120v60M370 120v50M40 190v70M120 190v70M200 190v70M270 190v70M340 190v70" />
        </g>
        {/* current location */}
        <circle cx="200" cy="128" r="18" fill="#3b82f6" opacity="0.16" />
        <circle cx="200" cy="128" r="10" fill="#3b82f6" opacity="0.24" />
        <circle cx="200" cy="128" r="5.5" fill="#2f6fed" stroke="#fff" strokeWidth="2.5" />
        <text x="208" y="122" fontSize="8" fill="#6b647f" fontFamily="Poppins, sans-serif">
          You are here
        </text>
      </svg>

      {PINS.map((pin, index) => (
        <button
          key={pin.label}
          type="button"
          onClick={() => onSelect?.(index)}
          aria-label={`Show ${pin.label} services`}
          className={cn(
            'absolute -translate-x-1/2 -translate-y-full transition-transform hover:scale-110 focus-visible:scale-110',
            selected === index && 'scale-110',
          )}
          style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
        >
          <span className="relative block">
            <svg width="26" height="34" viewBox="0 0 26 34" aria-hidden="true">
              <path
                d="M13 1C6.4 1 1 6.3 1 12.9 1 22 13 33 13 33s12-11 12-20.1C25 6.3 19.6 1 13 1Z"
                fill={pin.color}
                stroke="#ffffff"
                strokeWidth="1.8"
              />
              <circle cx="13" cy="12.5" r="4.6" fill="#fff" />
            </svg>
            {selected === index && (
              <span
                className="absolute inset-x-0 -bottom-1 mx-auto h-1.5 w-4 rounded-full opacity-40"
                style={{ background: pin.color }}
              />
            )}
          </span>
        </button>
      ))}

      <div className="absolute bottom-2 left-2 flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-[8px] font-medium text-ink-500 shadow-sm">
        <MapPin size={9} className="text-brand-600" /> Makeni, Bombali
      </div>
    </div>
  );
}

export function CycleRing({
  day,
  cycleLength,
  size = 184,
}: {
  day: number;
  cycleLength: number;
  size?: number;
}) {
  const radius = 74;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(Math.max(day / cycleLength, 0), 1);
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg viewBox="0 0 184 184" width={size} height={size} aria-hidden="true">
        <defs>
          <linearGradient id="cycleGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f7a8c4" />
            <stop offset="42%" stopColor="#ee4d86" />
            <stop offset="100%" stopColor="#b84bd3" />
          </linearGradient>
          <filter id="cycleGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#e93b74" floodOpacity="0.22" />
          </filter>
        </defs>
        <circle cx="92" cy="92" r={radius} fill="none" stroke="#f3edf8" strokeWidth="13" />
        <circle
          cx="92"
          cy="92"
          r={radius}
          fill="none"
          stroke="url(#cycleGrad)"
          strokeWidth="13"
          strokeLinecap="round"
          strokeDasharray={`${circumference * progress} ${circumference}`}
          transform="rotate(-90 92 92)"
          filter="url(#cycleGlow)"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <svg width="26" height="32" viewBox="0 0 24 30" aria-hidden="true">
          <defs>
            <linearGradient id="dropGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f26a9a" />
              <stop offset="100%" stopColor="#d92d6a" />
            </linearGradient>
          </defs>
          <path
            d="M12 1.5S3 12.2 3 18.2a9 9 0 0 0 18 0C21 12.2 12 1.5 12 1.5Z"
            fill="url(#dropGrad)"
          />
        </svg>
        <span className="mt-1 text-[11px] font-medium text-ink-500">Day {day}</span>
        <span className="text-[31px] font-bold leading-none tracking-tight text-ink-900">of {cycleLength}</span>
      </div>
    </div>
  );
}

export function GavelCard({ className }: { className?: string }) {
  return (
    <div className={cn('relative overflow-hidden rounded-2xl bg-[#ded5fa] p-5', className)}>
      <div className="relative z-10 max-w-[72%]">
        <p className="text-[15px] font-bold leading-snug text-[#2b1568]">Know your rights.</p>
        <p className="text-[15px] font-bold leading-snug text-[#2b1568]">Stand up for yourself.</p>
      </div>
      <div className="absolute -bottom-3 -right-2 rotate-[-18deg] text-[#4b2394]">
        <svg width="112" height="112" viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
          <rect x="38" y="42" width="24" height="12" rx="4" transform="rotate(45 50 48)" />
          <rect x="24" y="28" width="52" height="20" rx="7" transform="rotate(45 50 38)" />
          <rect x="61" y="52" width="9" height="38" rx="4" transform="rotate(-45 65 71)" />
          <circle cx="30" cy="78" r="12" opacity="0.25" />
          <circle cx="83" cy="28" r="7" opacity="0.2" />
        </svg>
      </div>
    </div>
  );
}

export function EmptyState({ title, note, icon }: { title: string; note?: string; icon?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#e4def4] bg-white/60 px-6 py-10 text-center">
      <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-600">
        {icon}
      </span>
      <p className="text-sm font-semibold text-ink-900">{title}</p>
      {note && <p className="mt-1 max-w-[240px] text-[11px] leading-relaxed text-ink-500">{note}</p>}
    </div>
  );
}
