import { FileText, LayoutDashboard, Settings, Users } from 'lucide-react';

// The admin pages, as they were in the sidebar.
export const NAV = [
  { key: 'dashboard', href: '/admin/dashboard', label: 'Dashboard', Icon: LayoutDashboard, active: (p) => p === '/admin/dashboard' },
  { key: 'staff', href: '/admin/dashboard/staff', label: 'All Staff', Icon: Users, active: (p) => p?.startsWith('/admin/dashboard/staff') },
  { key: 'news', href: '/admin/dashboard/news', label: 'News', Icon: FileText, active: (p) => p?.startsWith('/admin/dashboard/news') },
  { key: 'settings', href: '/admin/dashboard/settings', label: 'Settings', Icon: Settings, active: (p) => p?.startsWith('/admin/dashboard/settings') },
];

export const LOGO = '/assets/img/puc-logo.webp';
