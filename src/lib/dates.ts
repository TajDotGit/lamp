/** Placeholder until the user sets an exact date in Settings (phase 9). First day of the June 2027 window. */
export const DEFAULT_TEST_WINDOW = new Date(2027, 5, 1);

/** Whole calendar days from `from` until `target` (never negative). */
export function daysUntil(target: Date, from: Date = new Date()): number {
  const start = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  const end = new Date(target.getFullYear(), target.getMonth(), target.getDate());
  return Math.max(0, Math.round((end.getTime() - start.getTime()) / 86_400_000));
}
