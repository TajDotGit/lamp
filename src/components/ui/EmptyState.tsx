import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

export function EmptyState({ icon: Icon, children }: { icon?: LucideIcon; children: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-card border border-dashed border-border px-6 py-12 text-center text-muted">
      {Icon && <Icon aria-hidden className="h-8 w-8 text-brass/70" />}
      <p className="max-w-sm">{children}</p>
    </div>
  );
}
