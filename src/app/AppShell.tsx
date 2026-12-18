import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { Wordmark } from '@/components/Wordmark';
import { cn } from '@/lib/cn';
import { MOBILE_TABS, NAV_ITEMS, groupForPath, itemsInGroup } from './nav';
import { useUiStore } from './uiStore';

export function AppShell() {
  return (
    <div className="flex min-h-dvh">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-btn focus:bg-surface-raised focus:px-3 focus:py-2">
        Skip to content
      </a>
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <MobileHeader />
        <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-4 pb-28 pt-6 md:px-8 md:pb-12 md:pt-10">
          <Outlet />
        </main>
      </div>
      <MobileTabBar />
    </div>
  );
}

function Sidebar() {
  const collapsed = useUiStore((s) => s.sidebarCollapsed);
  const toggle = useUiStore((s) => s.toggleSidebar);
  return (
    <aside
      className={cn(
        'sticky top-0 hidden h-dvh shrink-0 flex-col border-r border-border bg-surface/60 transition-[width] md:flex',
        collapsed ? 'w-[68px]' : 'w-60',
      )}
    >
      <div className={cn('flex h-16 items-center', collapsed ? 'justify-center' : 'px-5')}>
        <Wordmark compact={collapsed} />
      </div>
      <nav aria-label="Main" className="flex-1 space-y-0.5 overflow-y-auto px-2 py-2">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            title={collapsed ? label : undefined}
            className={({ isActive }) =>
              cn(
                'flex h-10 items-center gap-3 rounded-btn px-3 text-sm transition-colors',
                collapsed && 'justify-center px-0',
                isActive
                  ? 'bg-accent/90 text-text'
                  : 'text-muted hover:bg-surface-raised hover:text-text',
              )
            }
          >
            <Icon aria-hidden className="h-[18px] w-[18px] shrink-0" />
            <span className={cn(collapsed && 'sr-only')}>{label}</span>
          </NavLink>
        ))}
      </nav>
      <button
        type="button"
        onClick={toggle}
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        className="m-2 flex h-10 items-center justify-center gap-2 rounded-btn text-sm text-muted hover:bg-surface-raised hover:text-text"
      >
        {collapsed ? <PanelLeftOpen className="h-[18px] w-[18px]" /> : <PanelLeftClose className="h-[18px] w-[18px]" />}
        {!collapsed && <span>Collapse</span>}
      </button>
    </aside>
  );
}

/** Mobile: wordmark plus sub-tabs for the active group (e.g. Tests | Drills). */
function MobileHeader() {
  const { pathname } = useLocation();
  const siblings = itemsInGroup(groupForPath(pathname));
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-bg/95 backdrop-blur md:hidden">
      <div className="flex h-14 items-center px-4">
        <Wordmark />
      </div>
      {siblings.length > 1 && (
        <nav aria-label="Section" className="flex gap-1 overflow-x-auto px-3 pb-2">
          {siblings.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                cn(
                  'whitespace-nowrap rounded-full px-3 py-1.5 text-sm',
                  isActive ? 'bg-surface-raised text-text ring-1 ring-brass/50' : 'text-muted',
                )
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}

function MobileTabBar() {
  const { pathname } = useLocation();
  const active = groupForPath(pathname);
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-border bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
    >
      {MOBILE_TABS.map(({ group, label, icon: Icon, routes }) => {
        const isActive = active === group;
        return (
          <NavLink
            key={group}
            to={routes[0]!}
            aria-current={isActive ? 'page' : undefined}
            className={cn(
              'flex h-16 flex-col items-center justify-center gap-1 text-[11px]',
              isActive ? 'text-brass' : 'text-muted',
            )}
          >
            <Icon aria-hidden className="h-5 w-5" />
            {label}
          </NavLink>
        );
      })}
    </nav>
  );
}
