export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'overview', label: 'Overview', href: '#overview' },
  { id: 'day-1', label: 'Day 1', href: '#day-1' },
  { id: 'day-2', label: 'Day 2', href: '#day-2' },
  { id: 'day-3', label: 'Day 3', href: '#day-3' },
  { id: 'route-map', label: 'Route Map', href: '#route-map' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'reflection', label: 'Journal', href: '#reflection' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];
