export const navigationItems = [
  { id: 'home', label: 'Home' },
  { id: 'overview', label: 'Overview' },
  { id: 'day-1', label: 'Day 1' },
  { id: 'day-2', label: 'Day 2' },
  { id: 'day-3', label: 'Day 3' },
  { id: 'route-map', label: 'Route Map' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'video-gallery', label: 'Videos' },
  { id: 'reflection', label: 'Reflection' },
  { id: 'contact', label: 'Contact' },
  { id: 'certificate', label: 'Certificate' },
] as const;

export const sectionIds: string[] = navigationItems.map((item) => item.id);
