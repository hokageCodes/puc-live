'use client';

import { Plus } from 'lucide-react';
import s from './requests.module.css';

const WITHDRAWABLE_PENDING = ['submitted', 'pending_teamlead', 'pending_linemanager', 'pending_hr'];
export const canWithdraw = (r) => !r.withdrawalRequestedAt && (r.status === 'approved' || WITHDRAWABLE_PENDING.includes(r.status));

const ROLE = { teamlead: 'Team Lead', linemanager: 'Line Manager', hr: 'HR' };
const stepRole = (role) => (role === 'teamLead' ? 'Team Lead' : role === 'lineManager' ? 'Line Manager' : 'HR');

// One readable summary of a request: its label, its tone (ok, wait, no, off) and who it waits on.
export function info(req) {
  const st = req.status || '';
  if (st === 'approved') return { label: 'Approved', tone: 'ok', with: 'Approved' };
  if (st === 'rejected') return { label: 'Declined', tone: 'no', with: 'Declined' };
  if (st.startsWith('pending_')) {
    const role = st.replace('pending_', '');
    return { label: `Pending ${ROLE[role] || 'HR'}`, tone: 'wait', with: role === 'hr' ? 'HR Operations' : ROLE[role] || 'HR' };
  }
  const label = st ? st.charAt(0).toUpperCase() + st.slice(1) : 'Pending';
  return { label, tone: st === 'submitted' ? 'wait' : 'off', with: st === 'submitted' ? 'Pending' : label };
}

export const days = (req) => Math.max(Math.round((new Date(req.endDate) - new Date(req.startDate)) / 86400000) + 1, 1);
const fmt = (date, opts) => new Date(date).toLocaleDateString('en-GB', opts);
export const range = (req) => {
  const a = fmt(req.startDate, { day: 'numeric', month: 'short' });
  const b = fmt(req.endDate, { day: 'numeric', month: 'short', year: 'numeric' });
  return new Date(req.startDate).toDateString() === new Date(req.endDate).toDateString() ? b : `${a} – ${b}`;
};
export const submitted = (req) => fmt(req.createdAt, { day: 'numeric', month: 'short', year: 'numeric' });

export const Tag = ({ req }) => {
  const i = info(req);
  return <span className={s.tag} data-tone={i.tone}>{i.label}</span>;
};

export const Eyebrow = ({ children }) => <p className={s.eyebrow}>{children}</p>;
export const Paper = ({ children, className = '' }) => <section className={`${s.paper} ${className}`}>{children}</section>;

export function Head({ r }) {
  return (
    <header className={s.head}>
      <div className={s.grow}>
        <Eyebrow>Requests</Eyebrow>
        <h1 className={s.h1}>My leave history</h1>
        <p className={s.lede}>A consolidated view of your submitted requests.</p>
      </div>
      <button type="button" onClick={r.openModal} className={s.btn}><Plus aria-hidden="true" />New request</button>
    </header>
  );
}

export function Empty({ r }) {
  return (
    <Paper>
      <p className={s.lede}>No leave requests yet.</p>
      <button type="button" onClick={r.openModal} className={s.link}>Submit your first request</button>
    </Paper>
  );
}

// The approval steps of one request, in order.
export function Chain({ req }) {
  const steps = req.approverChain || [];
  if (steps.length === 0) return <p className={s.fine}>No approval steps recorded.</p>;
  return (
    <ol className={s.chain} aria-label="Approval chain">
      {steps.map((step, i) => {
        const a = step.assignee;
        const name = a ? (a.firstName ? `${a.firstName} ${a.lastName || ''}`.trim() : String(a)) : 'Unassigned';
        const tone = step.status === 'approved' ? 'ok' : step.status === 'rejected' ? 'no' : 'wait';
        return (
          <li key={i} data-tone={tone}>
            <span className={s.mark} aria-hidden="true" />
            <span className={s.stepText}>
              <small>Step {i + 1} · {stepRole(step.role)}</small>
              <span>{name}</span>
              <small>{step.status}{step.actedAt ? ` · ${new Date(step.actedAt).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}` : ''}</small>
              {step.comment ? <small>Note: {step.comment}</small> : null}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export function Acts({ req, r }) {
  const open = !!r.expanded[req._id];
  return (
    <span className={s.acts}>
      <button type="button" className={s.link} aria-expanded={open} onClick={() => r.toggle(req._id)}>{open ? 'Hide chain' : 'View chain'}</button>
      {req.withdrawalRequestedAt ? (
        <span className={s.tag} data-tone="wait">Withdrawal pending</span>
      ) : canWithdraw(req) ? (
        <button type="button" className={`${s.link} ${s.danger}`} disabled={r.withdrawing === req._id} onClick={() => r.withdraw(req)}>
          {r.withdrawing === req._id ? 'Working…' : 'Withdraw'}
        </button>
      ) : null}
    </span>
  );
}

export function Pager({ r }) {
  if (r.totalPages <= 1) return null;
  const from = (r.page - 1) * r.pageSize + 1;
  const to = Math.min(r.page * r.pageSize, r.total);
  return (
    <nav className={s.pager} aria-label="Pages">
      <button type="button" onClick={() => r.setPage((p) => Math.max(1, p - 1))} disabled={r.page === 1}>Previous</button>
      <span>{r.total ? `${from}–${to} of ${r.total} · ` : ''}Page {r.page} of {r.totalPages}</span>
      <button type="button" onClick={() => r.setPage((p) => Math.min(r.totalPages, p + 1))} disabled={r.page === r.totalPages}>Next</button>
    </nav>
  );
}
