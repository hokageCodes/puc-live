import { CalendarDays, Plus } from 'lucide-react';

// The two places in the diary, and when each one counts as the current page.
export const NAV = [
  { key: 'calendar', href: '/diary', label: 'Calendar', short: 'Calendar', Icon: CalendarDays, active: (p) => p === '/diary' },
  { key: 'new', href: '/diary/new', label: 'New entry', short: 'New', Icon: Plus, active: (p) => p?.startsWith('/diary/new') },
];

export const LOGO = '/assets/img/puc-logo.webp';
