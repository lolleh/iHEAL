'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ScreenHeader({
  title,
  backHref,
  right,
  className,
  subtitle,
}: {
  title: string;
  backHref?: string;
  right?: React.ReactNode;
  className?: string;
  subtitle?: string;
}) {
  const router = useRouter();
  return (
    <header className={cn('screen-header', className)}>
      <div className="header-inner">
        <div className="flex min-w-0 items-center gap-2">
          <button
            type="button"
            className="icon-btn -ml-1.5"
            aria-label="Go back"
            onClick={() => {
              if (backHref) router.push(backHref);
              else router.back();
            }}
          >
            <ArrowLeft size={21} strokeWidth={2.2} />
          </button>
          <div className="min-w-0">
            <h1 className="header-title truncate">{title}</h1>
            {subtitle && <p className="mt-0.5 truncate text-[10px] text-white/65">{subtitle}</p>}
          </div>
        </div>
        {right ? <div className="flex shrink-0 items-center gap-1">{right}</div> : <span className="w-8" />}
      </div>
    </header>
  );
}
