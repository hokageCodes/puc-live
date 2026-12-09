'use client';

import { useLeaveAuth, useLeaveGuard } from '../../../components/leave/LeaveAuthContext';
import useCalendar from '../../../components/leave/calendar/useCalendar';
import Calendar from '../../../components/leave/calendar/Calendar';

export default function LeaveCalendarPage() {
  const { user, status } = useLeaveAuth();
  const { isAuthenticated } = useLeaveGuard();
  const c = useCalendar({ user, isAuthenticated });

  if (status === 'loading' || status === 'authenticating' || c.loading || !isAuthenticated) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="rounded-lg border border-slate-200 bg-slate-50 px-6 py-4 text-sm text-slate-600">Loading calendar…</div>
      </div>
    );
  }
  if (c.error) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="rounded-lg border border-red-200 bg-red-50 px-6 py-4 text-sm text-red-600">{c.error}</div>
      </div>
    );
  }
  return <Calendar c={c} />;
}
