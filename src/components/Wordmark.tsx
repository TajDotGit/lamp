import { cn } from '@/lib/cn';

export function LampIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={cn('h-7 w-7', className)}>
      <ellipse cx="16" cy="17" rx="9" ry="3" fill="rgb(var(--brass))" opacity=".18" />
      <path d="M9.5 14 L16 5.5 L22.5 14 Z" fill="rgb(var(--brass))" />
      <rect x="15" y="14" width="2" height="9" fill="rgb(var(--brass))" />
      <rect x="10" y="23" width="12" height="2.6" rx="1.2" fill="rgb(var(--accent))" />
    </svg>
  );
}

export function Wordmark({ className, compact }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <LampIcon />
      {!compact && <span className="font-display text-2xl font-semibold tracking-[0.18em]">LAMP</span>}
    </span>
  );
}
