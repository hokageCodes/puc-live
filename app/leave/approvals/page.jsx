'use client';

import { ShieldAlert } from 'lucide-react';
import { useLeaveAuth, useLeaveGuard } from '../../../components/leave/LeaveAuthContext';
import useApprovals from '../../../components/leave/approvals/useApprovals';
import Ledger from '../../../components/leave/approvals/Ledger';

export default function LeaveApprovalsPage() {
  const { user, status, basePath } = useLeaveAuth();
  const { isAuthenticated } = useLeaveGuard();
  const a = useApprovals({ user, isAuthenticated });

  if (status === 'loading' || status === 'authenticating' || a.loading || !isAuthenticated) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="rounded-lg border border-slate-200 bg-slate-50 px-6 py-4 text-sm text-slate-600">
          Loading approval workspace…
        </div>
      </div>
    );
  }

  if (!a.approver) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <ShieldAlert className="h-6 w-6" />
        </div>
        <h1 className="mt-4 text-xl font-semibold text-slate-900">No approval access</h1>
        <p className="mt-2 text-sm text-slate-600">
          This area is reserved for team leads, line managers, and HR. If you believe you should have access,
          contact HR operations.
        </p>
        <div className="mt-4 text-sm text-slate-500">
          <a href="mailto:hr@paulusoro.com" className="font-medium text-emerald-600 hover:underline">hr@paulusoro.com</a>
        </div>
      </div>
    );
  }

  if (a.error) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="rounded-lg border border-red-200 bg-red-50 px-6 py-4 text-sm text-red-600">{a.error}</div>
      </div>
    );
  }

  return <Ledger a={a} basePath={basePath} />;
}
