import {
  BookA,
  BookOpen,
  ChartColumn,
  FileText,
  House,
  Layers,
  LibraryBig,
  NotebookPen,
  PenLine,
  RotateCcw,
  Settings,
  Ellipsis,
  Target,
  type LucideIcon,
} from 'lucide-react';

export type NavGroup = 'home' | 'practice' | 'review' | 'guide' | 'more';
export type NavItem = { to: string; label: string; icon: LucideIcon; group: NavGroup };

/** Desktop sidebar order (spec §8). */
export const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Home', icon: House, group: 'home' },
  { to: '/tests', label: 'Practice Tests', icon: FileText, group: 'practice' },
  { to: '/drills', label: 'Drills', icon: Target, group: 'practice' },
  { to: '/review', label: 'Review', icon: RotateCcw, group: 'review' },
  { to: '/journal', label: 'Journal', icon: NotebookPen, group: 'review' },
  { to: '/analytics', label: 'Analytics', icon: ChartColumn, group: 'more' },
  { to: '/guide', label: 'Study Guide', icon: BookOpen, group: 'guide' },
  { to: '/flashcards', label: 'Flashcards', icon: Layers, group: 'guide' },
  { to: '/glossary', label: 'Glossary', icon: BookA, group: 'guide' },
  { to: '/writing', label: 'Writing', icon: PenLine, group: 'more' },
  { to: '/settings', label: 'Settings', icon: Settings, group: 'more' },
];

/** Mobile bottom tab bar. Each tab opens its first route; siblings appear as sub-tabs. */
export const MOBILE_TABS: { group: NavGroup; label: string; icon: LucideIcon; routes: string[] }[] = [
  { group: 'home', label: 'Home', icon: House, routes: ['/'] },
  { group: 'practice', label: 'Practice', icon: Target, routes: ['/tests', '/drills'] },
  { group: 'review', label: 'Review', icon: RotateCcw, routes: ['/review', '/journal'] },
  { group: 'guide', label: 'Guide', icon: LibraryBig, routes: ['/guide', '/flashcards', '/glossary'] },
  { group: 'more', label: 'More', icon: Ellipsis, routes: ['/analytics', '/writing', '/settings'] },
];

export function groupForPath(pathname: string): NavGroup {
  if (pathname === '/') return 'home';
  const item = NAV_ITEMS.find((i) => i.to !== '/' && (pathname === i.to || pathname.startsWith(i.to + '/')));
  return item?.group ?? 'home';
}

export function itemsInGroup(group: NavGroup): NavItem[] {
  const tab = MOBILE_TABS.find((t) => t.group === group);
  return (tab?.routes ?? []).map((r) => NAV_ITEMS.find((i) => i.to === r)!).filter(Boolean);
}
