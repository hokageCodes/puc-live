'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { toast } from 'react-toastify';
import { leaveApi } from '../../../utils/api';

export const isApproverRole = (roles) => Array.isArray(roles) && roles.some((r) => ['teamLead', 'lineManager', 'hr'].includes(r));

const COVERAGE = { handover: 'Shared handover notes', delegated: 'Delegated to a colleague', pending: 'To be delegated' };
const STAGE = { teamlead: 'Team Lead', linemanager: 'Line Manager', hr: 'HR' };

const fmt = (d, o) => new Date(d).toLocaleDateString('en-GB', o);
const range = (a, b) => {
  const x = fmt(a, { day: 'numeric', month: 'short', year: 'numeric' });
  const y = fmt(b, { day: 'numeric', month: 'short', year: 'numeric' });
  return new Date(a).getTime() === new Date(b).getTime() ? x : `${x} – ${y}`;
};
// Working days (Mon–Fri), inclusive, the way the backend counts them.
const workingDays = (a, b) => {
  const s = new Date(a); const e = new Date(b);
  s.setUTCHours(0, 0, 0, 0); e.setUTCHours(0, 0, 0, 0);
  let n = 0;
  for (const c = new Date(s); c <= e; c.setUTCDate(c.getUTCDate() + 1)) if (![0, 6].includes(c.getUTCDay())) n += 1;
  return n;
};
export const ago = (date) => {
  const ms = Date.now() - new Date(date).getTime();
  const m = Math.floor(ms / 60000); const h = Math.floor(ms / 3600000); const d = Math.floor(ms / 86400000);
  return m < 60 ? `${Math.max(m, 0)}m ago` : h < 24 ? `${h}h ago` : `${d}d ago`;
};
const monthName = (ym) => {
  if (!ym || !/^\d{4}-\d{2}$/.test(ym)) return ym || '';
  const [y, m] = ym.split('-').map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
};
export const initials = (name) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join('') || '?';

// The pending queue, each request read into what an approver needs, and the actions they can take on it.
export default function useApprovals({ user, isAuthenticated }) {
  const approver = useMemo(() => isApproverRole(user?.roles), [user?.roles]);
  const [raw, setRaw] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sheet, setSheet] = useState(null); // { row, action }
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    if (!isAuthenticated || !approver) { setLoading(false); return; }
    try {
      setError(null);
      setRaw((await leaveApi.getPendingApprovals()) || []);
    } catch (err) {
      console.error('Error fetching approvals:', err);
      setError('Failed to load pending approvals. Please refresh the page.');
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated, approver]);

  useEffect(() => { load(); }, [load]);

  const rows = useMemo(() => raw.map((req) => {
    const name = req.staff ? `${req.staff.firstName || ''} ${req.staff.lastName || ''}`.trim() || 'Unknown' : 'Unknown';
    const roles = user?.roles || [];
    const pending = (req.approverChain || []).find((s) => s.status === 'pending');
    const assignee = pending?.assignee ? String(pending.assignee._id || pending.assignee) : null;
    const canAct = Boolean(pending && ((assignee && assignee === user?.id) || roles.includes(pending.role)));
    const isWithdrawal = req.status === 'approved' && Boolean(req.withdrawalRequestedAt);
    const onChain = (req.approverChain || []).some((s) => { const id = s?.assignee?._id || s?.assignee; return id && String(id) === user?.id; });
    const canWithdrawal = isWithdrawal && (roles.some((r) => ['hr', 'admin'].includes(r)) || onChain);
    const notes = (req.timeline || []).filter((t) => t.note);
    const days = workingDays(req.startDate, req.endDate);

    let actions = [];
    if (isWithdrawal && canWithdrawal) {
      actions = [
        { key: 'confirm', label: 'Confirm withdrawal', verb: 'Confirm the withdrawal', needsText: false, tone: 'danger', done: 'Withdrawal confirmed', run: (t) => leaveApi.confirmWithdrawal(req._id, t || undefined) },
        { key: 'keep', label: 'Keep leave', verb: 'Keep this leave', needsText: false, tone: 'quiet', done: 'Withdrawal declined; leave kept', run: (t) => leaveApi.declineWithdrawal(req._id, t || undefined) },
      ];
    } else if (!isWithdrawal && canAct) {
      actions = [
        { key: 'approve', label: 'Approve', verb: 'Approve', needsText: false, tone: 'primary', done: 'Request approved', run: (t) => leaveApi.approveRequest(req._id, t || undefined) },
        { key: 'reject', label: 'Reject', verb: 'Reject', needsText: true, tone: 'quiet', done: 'Request rejected', run: (t) => leaveApi.rejectRequest(req._id, t) },
      ];
    }

    return {
      id: req._id,
      name,
      type: req.leaveType?.name || 'Leave',
      dates: range(req.startDate, req.endDate),
      days,
      start: req.startDate,
      reason: req.reason || '',
      coverage: COVERAGE[req.coveragePlan] || req.coveragePlan || '',
      handover: req.handoverNotes || '',
      allowance: req.leaveAllowance ? `Allowance requested${req.allowanceMonth ? ` · pay in ${monthName(req.allowanceMonth)}` : ''}` : '',
      note: notes.length ? notes[notes.length - 1].note : '',
      sent: ago(req.createdAt || req.timeline?.[0]?.timestamp),
      kind: isWithdrawal ? 'withdrawal' : 'leave',
      stage: isWithdrawal ? 'Withdrawal requested' : req.status === 'approved' ? 'Approved' : `Awaiting ${STAGE[(req.status || '').replace('pending_', '')] || 'approval'}`,
      withdrawalReason: isWithdrawal ? req.withdrawalReason || '' : '',
      actions,
    };
  }), [raw, user?.id, user?.roles]);

  const ask = (row, action) => setSheet({ row, action });
  const closeSheet = () => { if (!busy) setSheet(null); };

  const confirm = async (text) => {
    if (!sheet || busy) return;
    setBusy(true);
    try {
      await sheet.action.run(text.trim());
      toast.success(sheet.action.done);
      setSheet(null);
      await load();
    } catch (err) {
      console.error('Approval action failed:', err);
      toast.error(err?.message || 'Something went wrong. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  return { approver, rows, loading, error, sheet, ask, closeSheet, confirm, busy };
}
