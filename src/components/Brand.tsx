import Link from 'next/link';
import { cn } from '@/lib/utils';

type LogoProps = {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  variant?: 'color' | 'white' | 'light';
  showTagline?: boolean;
  href?: string | null;
  className?: string;
  align?: 'left' | 'center';
};

const SIZES = {
  xs: { icon: 28, word: 20, tag: 5.5, gap: 6 },
  sm: { icon: 38, word: 27, tag: 7, gap: 8 },
  md: { icon: 52, word: 37, tag: 8.5, gap: 10 },
  lg: { icon: 76, word: 54, tag: 11.5, gap: 12 },
};

export function Logo({
  size = 'sm',
  variant = 'color',
  showTagline = true,
  href = '/home',
  className,
  align = 'left',
}: LogoProps) {
  const s = SIZES[size];
  const isWhite = variant === 'white';
  const wordColor = isWhite ? '#ffffff' : variant === 'light' ? '#ffffff' : '#4b2394';
  const tagColor = isWhite ? 'rgba(255,255,255,0.78)' : variant === 'light' ? 'rgba(255,255,255,0.8)' : '#4b2394';

  const inner = (
    <span
      className={cn('inline-flex items-center', className)}
      style={{ gap: s.gap, flexDirection: align === 'center' ? 'column' : 'row', textAlign: align }}
    >
      <img
        src={isWhite ? '/brand/logo-icon-white.png' : '/brand/logo-icon-transparent.png'}
        alt=""
        width={s.icon}
        height={s.icon}
        className="shrink-0 object-contain"
        style={{
          width: s.icon,
          height: s.icon,
          filter: isWhite ? 'drop-shadow(0 1px 0 rgba(0,0,0,0.04))' : undefined,
        }}
      />
      <span className="flex flex-col" style={{ alignItems: align === 'center' ? 'center' : 'flex-start' }}>
        <span
          className="logo-word"
          style={{ fontSize: s.word, color: wordColor, letterSpacing: '-0.05em' }}
        >
          iHEAL
        </span>
        {showTagline && (
          <span
            className="logo-tag whitespace-nowrap"
            style={{ fontSize: s.tag, color: tagColor, marginTop: 1 }}
          >
            Healthy. Safe. Empowered.
          </span>
        )}
      </span>
    </span>
  );

  if (href) {
    return (
      <Link href={href} aria-label="iHEAL home" className="inline-flex">
        {inner}
      </Link>
    );
  }
  return inner;
}

export function Skyline({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 430 90"
      className={className}
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="skylineFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2b1568" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#241057" />
        </linearGradient>
      </defs>
      <g fill="url(#skylineFade)">
        <path d="M0 68h18v-9h10v9h9V49h5v-8h4v8h6v19h8V43h9v-6h3v6h8v25h7V55h11v13h9V36h12v-7h3v7h8v32h10V52h8v16h9V44h6v-5h3v5h7v24h8V57h10v11h9V38h10v-6h4v6h9v30h8V50h9v18h8V60h12v8h9V34h11v-8h4v8h8v34h10V55h9v13h8V45h7v-6h3v6h8v23h9V58h10v10h9V40h9v-5h4v5h8v28h10V54h9v14h9V47h7v-5h3v5h8v21h9V61h10v7h9V43h10v-6h4v6h9v25h8V56h9v12h9V39h10v-6h4v6h8v29h8V53h10v15h9V46h7v-6h3v6h9v22h9V59h10v9h10V41h9v-6h4v6h9v27h9V56h9v12h9V49h6v-5h3v5h8v19h8V62h9v6H0z" />
        <path d="M0 78h430v12H0z" opacity="0.85" />
      </g>
      {/* Palm trees */}
      <g fill="none" stroke="#2b1568" strokeWidth="3" strokeLinecap="round" opacity="0.9">
        <path d="M52 80c2-16 3-27 1-38" />
        <path d="M53 44c-8-6-15-7-21-5M53 44c8-8 15-10 22-8M53 46c-6-9-6-16-3-21M53 46c7-7 14-10 21-10M53 44c0-8 2-14 6-19" />
        <path d="M376 82c-2-14-2-25 1-36" />
        <path d="M377 48c-7-6-14-8-21-7M377 48c7-7 14-9 21-6M377 50c-5-9-5-15-2-21M377 50c6-8 13-11 20-11" />
      </g>
      <g fill="#2b1568" opacity="0.9">
        <circle cx="146" cy="31" r="2.6" />
        <path d="M146 31V12M146 16l-7 4M146 20l7 4" stroke="#2b1568" strokeWidth="2" />
      </g>
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex flex-col leading-none', className)}>
      <span className="logo-word text-[34px]">iHEAL</span>
      <span className="logo-tag mt-0.5 text-[8px]">Healthy. Safe. Empowered.</span>
    </span>
  );
}
