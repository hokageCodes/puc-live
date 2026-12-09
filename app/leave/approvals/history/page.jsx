'use client';

import { useLeaveAuth, useLeaveGuard } from '../../../../components/leave/LeaveAuthContext';
import History from '../../../../components/leave/approvals/History';

export default function ApprovalsHistoryPage() {
  const { user, status, basePath } = useLeaveAuth();
  const { isAuthenticated } = useLeaveGuard();
  if (status === 'loading' || status === 'authenticating' || !isAuthenticated) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="rounded-lg border border-slate-200 bg-slate-50 px-6 py-4 text-sm text-slate-600">Loading approval history…</div>
      </div>
    );
  }
  return <History user={user} basePath={basePath} />;
}
