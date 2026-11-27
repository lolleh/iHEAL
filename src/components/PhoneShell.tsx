import { cn } from '@/lib/utils';

export function PhoneShell({
  children,
  statusTone = 'light',
  className,
}: {
  children: React.ReactNode;
  statusTone?: 'light' | 'dark' | 'transparent';
  className?: string;
}) {
  return (
    <div className="stage">
      <div className={cn('phone-shell', className)}>
        <StatusBar tone={statusTone} />
        {children}
      </div>
    </div>
  );
}

export function StatusBar({ tone }: { tone: 'light' | 'dark' | 'transparent' }) {
  return (
    <div
      className={cn(
        'statusbar',
        tone === 'dark' && 'statusbar-dark',
        tone === 'light' && 'statusbar-light',
        tone === 'transparent' && 'statusbar-transparent',
      )}
      aria-hidden="true"
    >
      <span>9:41</span>
      <span className="flex items-center gap-1.5">
        <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor" aria-hidden="true">
          <rect x="0" y="7" width="3" height="4" rx="0.8" />
          <rect x="4.5" y="5" width="3" height="6" rx="0.8" />
          <rect x="9" y="2.5" width="3" height="8.5" rx="0.8" />
          <rect x="13.5" y="0" width="3" height="11" rx="0.8" />
        </svg>
        <svg width="16" height="11" viewBox="0 0 16 11" fill="currentColor" aria-hidden="true">
          <path d="M8 10.2 5.4 7.6a3.7 3.7 0 0 1 5.2 0L8 10.2Zm0-4.9a6.7 6.7 0 0 0-4.7 1.9L1.5 5.4a9.2 9.2 0 0 1 13 0l-1.8 1.8A6.7 6.7 0 0 0 8 5.3Zm0-4.7a11.5 11.5 0 0 0-8.1 3.3L-1.9 2.1a13.9 13.9 0 0 1 19.8 0l-1.8 1.8A11.5 11.5 0 0 0 8 0.6Z" />
        </svg>
        <svg width="25" height="12" viewBox="0 0 25 12" aria-hidden="true">
          <rect x="0.5" y="0.5" width="21" height="11" rx="3" stroke="currentColor" fill="none" opacity="0.5" />
          <rect x="2.5" y="2.5" width="15" height="7" rx="1.5" fill="currentColor" />
          <path d="M23 4v4a2.2 2.2 0 0 0 0-4Z" fill="currentColor" opacity="0.6" />
        </svg>
      </span>
    </div>
  );
}
