import type { ReactNode } from 'react';

export function PageHeader({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: ReactNode }) {
  return (
    <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-3xl md:text-4xl">{title}</h1>
        <div className="brass-rule" />
        {subtitle && <p className="mt-3 max-w-prose text-muted">{subtitle}</p>}
      </div>
      {actions}
    </header>
  );
}
