import type { LucideIcon } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { EmptyState } from '@/components/ui/EmptyState';

/** Temporary screen used until a feature's build phase lands. */
export function PlaceholderPage({
  title,
  subtitle,
  icon,
  empty,
  phase,
}: {
  title: string;
  subtitle: string;
  icon: LucideIcon;
  empty: string;
  phase: number;
}) {
  return (
    <>
      <PageHeader title={title} subtitle={subtitle} />
      <EmptyState icon={icon}>{empty}</EmptyState>
      <p className="mt-4 text-center text-xs text-muted/70">Coming in build phase {phase}.</p>
    </>
  );
}
