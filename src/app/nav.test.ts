import { groupForPath, itemsInGroup, MOBILE_TABS, NAV_ITEMS } from './nav';

describe('navigation config', () => {
  it('maps every mobile tab route to a sidebar item', () => {
    for (const tab of MOBILE_TABS) {
      for (const route of tab.routes) expect(NAV_ITEMS.some((i) => i.to === route)).toBe(true);
    }
  });

  it('covers every sidebar item with exactly one mobile tab', () => {
    for (const item of NAV_ITEMS) {
      expect(MOBILE_TABS.filter((t) => t.routes.includes(item.to))).toHaveLength(1);
    }
  });

  it('resolves groups from paths, including nested routes', () => {
    expect(groupForPath('/')).toBe('home');
    expect(groupForPath('/drills')).toBe('practice');
    expect(groupForPath('/tests/pt-0001')).toBe('practice');
    expect(groupForPath('/glossary/sufficient-condition')).toBe('guide');
    expect(groupForPath('/settings')).toBe('more');
    expect(itemsInGroup('review').map((i) => i.to)).toEqual(['/review', '/journal']);
  });
});
