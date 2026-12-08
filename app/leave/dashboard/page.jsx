'use client';

import { useMemo, useEffect, useState } from 'react';
import {
  CalendarDays,
  CheckCircle2,
} from 'lucide-react';
import { useLeaveAuth, useLeaveGuard } from '../../../components/leave/LeaveAuthContext';
import LeaveRequestModal from '../../../components/leave/LeaveRequestModal';
import { leaveApi } from '../../../utils/api';
import Welcome from '../../../components/leave/overview/welcome/Welcome';
import Upcoming from '../../../components/leave/overview/upcoming/Calendar';

function formatDateRange(startDate, endDate) {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const startStr = start.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  const endStr = end.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  if (startStr === endStr.split(' ').slice(0, 2).join(' ')) {
    return startStr;
  }
  return `${startStr} – ${endStr}`;
}

function formatStatus(status) {
  if (status === 'approved') return 'Approved';
  if (status === 'rejected') return 'Declined';
  if (status.startsWith('pending_')) {
    const role = status.replace('pending_', '');
    return `Pending ${role === 'teamlead' ? 'Team Lead' : role === 'linemanager' ? 'Line Manager' : 'HR'}`;
  }
  return status;
}

function getTimeAgo(date) {
  const now = new Date();
  const then = new Date(date);
  const diffMs = now - then;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  return `${diffDays}d ago`;
}

export default function LeaveDashboardPage() {
  const { user, status, basePath } = useLeaveAuth();
  const { isAuthenticated } = useLeaveGuard();
  const [balances, setBalances] = useState([]);
  const [myRequests, setMyRequests] = useState([]);
  const [pendingApprovals, setPendingApprovals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  const isLoading = status === 'loading' || status === 'authenticating' || loading;

  const isApprover = useMemo(() => {
    const roles = Array.isArray(user?.roles) ? user.roles : [];
    return roles.some((role) => ['teamLead', 'lineManager', 'hr'].includes(role));
  }, [user?.roles]);

  useEffect(() => {
    if (!isAuthenticated) return;

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const [balancesData, requestsData, approvalsData] = await Promise.all([
          leaveApi.getMyBalances().catch(() => []),
          leaveApi.getMyRequests().catch(() => []),
          isApprover ? leaveApi.getPendingApprovals().catch(() => []) : Promise.resolve([]),
        ]);

        setBalances(balancesData);
        setMyRequests(requestsData);
        setPendingApprovals(approvalsData);
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
        setError('Failed to load dashboard data. Please refresh the page.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [isAuthenticated, isApprover, reloadKey]);

  // Get upcoming leave (approved or pending, within next 30 days)
  const upcomingLeave = useMemo(() => {
    const now = new Date();
    const thirtyDaysFromNow = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

    return myRequests
      .filter((req) => {
        const startDate = new Date(req.startDate);
        return (
          (req.status === 'approved' || req.status.startsWith('pending_')) &&
          startDate >= now &&
          startDate <= thirtyDaysFromNow
        );
      })
      .slice(0, 5)
      .map((req) => ({
        id: req._id,
        type: req.leaveType?.name || 'Leave',
        dates: formatDateRange(req.startDate, req.endDate),
        startsIn: Math.ceil((new Date(req.startDate) - new Date()) / 86400000),
        days: Math.max(Math.round((new Date(req.endDate) - new Date(req.startDate)) / 86400000) + 1, 1),
        endDay: new Date(req.endDate).getDate(),
        endMonth: new Date(req.endDate).toLocaleDateString('en-GB', { month: 'short' }),
        startWeekday: new Date(req.startDate).toLocaleDateString('en-GB', { weekday: 'long' }),
        backDay: new Date(new Date(req.endDate).getTime() + 86400000).getDate(),
        backMonth: new Date(new Date(req.endDate).getTime() + 86400000).toLocaleDateString('en-GB', { month: 'short' }),
        backWeekday: new Date(new Date(req.endDate).getTime() + 86400000).toLocaleDateString('en-GB', { weekday: 'long' }),
        day: new Date(req.startDate).getDate(),
        month: new Date(req.startDate).toLocaleDateString('en-GB', { month: 'short' }),
        status: formatStatus(req.status),
        submittedBy: 'You',
      }));
  }, [myRequests]);

  // Build activity feed from requests timeline
  const activity = useMemo(() => {
    const activities = [];
    myRequests.slice(0, 5).forEach((req) => {
      if (req.timeline && req.timeline.length > 0) {
        const latest = req.timeline[req.timeline.length - 1];
        if (latest.event === 'approved') {
          activities.push({
            id: `activity-${req._id}-approved`,
            label: `${formatStatus(req.status)} your ${req.leaveType?.name || 'Leave'} request`,
            meta: getTimeAgo(latest.timestamp),
            icon: CheckCircle2,
            tone: 'success',
          });
        } else if (latest.event === 'submitted') {
          activities.push({
            id: `activity-${req._id}-submitted`,
            label: `You submitted a ${req.leaveType?.name || 'Leave'} request`,
            meta: getTimeAgo(latest.timestamp),
            icon: CalendarDays,
            tone: 'default',
          });
        }
      }
    });
    return activities.sort((a, b) => new Date(b.meta) - new Date(a.meta)).slice(0, 3);
  }, [myRequests]);

  if (isLoading || !isAuthenticated) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center gap-3 text-sm text-slate-600" role="status">
        <span className="h-7 w-7 animate-spin rounded-full border-[3px] border-emerald-800 border-t-transparent" aria-hidden="true" />
        Loading your workspace…
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700" role="alert">{error}</div>
    );
  }

  // One cell for each of the next 30 days, lit where leave is booked.
  const booked = Array.from({ length: 30 }, (_, i) => {
    const day = new Date();
    day.setHours(0, 0, 0, 0);
    day.setDate(day.getDate() + i);
    return myRequests.some((req) => {
      if (!(req.status === 'approved' || req.status?.startsWith('pending_'))) return false;
      const start = new Date(req.startDate); start.setHours(0, 0, 0, 0);
      const end = new Date(req.endDate); end.setHours(0, 0, 0, 0);
      return day >= start && day <= end;
    });
  });

  const d = {
    firstName: user?.firstName,
    booked,
    basePath,
    isApprover,
    openModal: () => setModalOpen(true),
    balances: balances.map((balance) => {
      const total = balance.allocated + balance.carriedOver;
      const used = balance.used;
      const upcoming = balance.pending;
      return {
        key: balance.type?.id || balance.type?.code || balance.type?.name,
        label: balance.type?.name || 'Leave',
        total,
        used,
        upcoming,
        remaining: Math.max(total - used - upcoming, 0),
        pct: total > 0 ? Math.min(Math.round(((used + upcoming) / total) * 100), 100) : 0,
      };
    }),
    upcoming: upcomingLeave,
    ownPending: myRequests.filter((req) => req.status?.startsWith('pending_')).length,
    activity,
    pending: pendingApprovals.slice(0, 5).map((item) => ({
      id: item._id,
      staff: item.staff ? `${item.staff.firstName || ''} ${item.staff.lastName || ''}`.trim() : 'Unknown',
      type: item.leaveType?.name || 'Leave',
      dates: formatDateRange(item.startDate, item.endDate),
      stage: formatStatus(item.status),
      waiting: getTimeAgo(item.createdAt || item.timeline?.[0]?.timestamp),
    })),
  };

  return (
    <>
      {/* The overview is being built section by section. The other data (balances, upcoming,
          activity, pending, booked days) stays in `d`, ready for the next sections. */}
      <div className="flex flex-wrap items-stretch gap-5 lg:min-h-[calc(100dvh-8rem)]">
        <Welcome d={d} />
        <div className="flex min-w-0 flex-1 basis-[460px] [&>*]:flex-1"><Upcoming d={d} /></div>
      </div>
      <LeaveRequestModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onCreated={() => {
          setModalOpen(false);
          setReloadKey((k) => k + 1);
        }}
      />
    </>
  );
}
