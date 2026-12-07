import { BookOpenText, CalendarClock, CalendarDays, ClipboardList, LayoutDashboard, ListChecks } from 'lucide-react';

export const LOGO = '/assets/img/puc-logo.webp';

// The leave portal's pages, as they were in the sidebar. `roles` limits a page to those approvers.
export const NAV_ITEMS = [
  { href: '/leave/dashboard', label: 'Overview', description: 'Balances, activity, and quick actions', icon: LayoutDashboard },
  { href: '/leave/requests', label: 'My Requests', description: 'Track submitted leave requests', icon: ClipboardList },
  { href: '/leave/request/new', label: 'New Request', description: 'Book time off for yourself', icon: CalendarDays },
  { href: '/leave/approvals', label: 'Approvals', description: 'Review pending team requests', icon: ListChecks, roles: ['teamLead', 'lineManager', 'hr'] },
  { href: '/leave/approvals/history', label: 'Approvals history', description: 'Your approval actions & request history', icon: ListChecks, roles: ['teamLead', 'lineManager', 'hr'] },
  { href: '/leave/calendar', label: 'Leave Calendar', description: 'Visualise upcoming absences', icon: CalendarClock },
  { href: '/diary', label: 'Court Diary', description: 'Shared court dates by team', icon: BookOpenText },
];

export const formatRoles = (roles) => (Array.isArray(roles) && roles.length ? roles.join(', ') : 'Staff');
