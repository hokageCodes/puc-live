'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { leaveApi } from '../../../utils/api';
import s from './approvals.module.css';

const PAGE_SIZE = 15;
const EVENTS = [{ k: 'all', name: 'All' }, { k: 'approved', name: 'Approved' }, { k: 'rejected', name: 'Rejected' }];
const STATUSES = [{ k: 'all', name: 'All' }, { k: 'pending', name: 'In progress' }, { k: 'approved', name: 'Approved' }, { k: 'rejected', name: 'Rejected' }];

const d = (v, o) => new Date(v).toLocaleDateString('en-GB', o);
const range = (a, b) => {
  const x = d(a, { day: 'numeric', month: 'short', year: 'numeric' });
  const y = d(b, { day: 'numeric', month: 'short', year: 'numeric' });
  return new Date(a).toDateString() === new Date(b).toDateString() ? x : `${x} – ${y}`;
};
const when = (v) => `${d(v, { day: 'numeric', month: 'short' })}, ${new Date(v).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`;
const monthOf = (v) => d(v, { month: 'long', year: 'numeric' });
const label = (e) => (e === 'approved' ? 'Approved' : e === 'rejected' ? 'Rejected' : String(e || 'Action').replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase()));
const tone = (e) => (e === 'approved' ? 'ok' : e === 'rejected' ? 'no' : 'wait');
const reqTone = (st) => (st === 'approved' ? 'ok' : st === 'rejected' ? 'no' : 'wait');
const reqLabel = (st) => (st === 'rejected' ? 'Declined' : st === 'approved' ? 'Approved' : st?.startsWith('pending_') ? 'In progress' : label(st));

function Pager({ page, setPage, total }) {
  const pages = Math.ceil(total / PAGE_SIZE);
  if (pages <= 1) return null;
  const from = (page - 1) * PAGE_SIZE + 1;
  return (
    <nav className={s.pager} aria-label="Pages">
      <button type="button" onClick={() => setPage(page - 1)} disabled={page === 1}>Previous</button>
      <span>{from}–{Math.min(page * PAGE_SIZE, total)} of {total} · Page {page} of {pages}</span>
      <button type="button" onClick={() => setPage(page + 1)} disabled={page === pages}>Next</button>
    </nav>
  );
}

// Every decision made (yours, or the firm's for HR), and your own requests, searchable and grouped by month.
export default function History({ user, basePath }) {
  // HR/admin get a firm-wide view; the backend decides what data comes back.
  const firmWide = useMemo(() => (user?.roles || []).map((r) => String(r).toLowerCase()).some((r) => r === 'hr' || r === 'admin'), [user]);
  const [actions, setActions] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tab, setTab] = useState('actions');
  const [search, setSearch] = useState('');
  const [event, setEvent] = useState('all');
  const [status, setStatus] = useState('all');
  const [page, setPage] = useState(1);

  useEffect(() => {
    (async () => {
      try {
        const [a, r] = await Promise.all([leaveApi.getMyApprovals(), leaveApi.getMyRequests()]);
        setActions(a || []);
        setRequests(r || []);
      } catch (err) {
        console.error('Failed to load approvals history', err);
        setError('Failed to load approvals history. Please refresh the page.');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const q = search.trim().toLowerCase();
  const rows = useMemo(() => (tab === 'actions'
    ? actions.filter((a) => (event === 'all' || a.event === event) && (!q || [a.staffName, a.leaveType, a.actorName].some((v) => (v || '').toLowerCase().includes(q))))
    : requests.filter((r) => (status === 'all' || (status === 'pending' ? r.status?.startsWith('pending_') || r.status === 'submitted' : r.status === status)) && (!q || (r.leaveType?.name || '').toLowerCase().includes(q)))
  ), [tab, actions, requests, event, status, q]);

  if (loading) return <div className="flex min-h-[60vh] items-center justify-center"><div className="rounded-lg border border-slate-200 bg-slate-50 px-6 py-4 text-sm text-slate-600">Loading approval history…</div></div>;
  if (error) return <div className="flex min-h-[60vh] items-center justify-center"><div className="rounded-lg border border-red-200 bg-red-50 px-6 py-4 text-sm text-red-600">{error}</div></div>;

  const shown = rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const approved = actions.filter((a) => a.event === 'approved').length;
  const rejected = actions.filter((a) => a.event === 'rejected').length;
  const change = (fn) => (v) => { fn(v); setPage(1); };
  let lastMonth = null;

  return (
    <div className={s.stage}>
      <header className={s.head}>
        <div className={s.grow}>
          <p className={s.eyebrow}>Approvals</p>
          <h1 className={s.h1}>Past decisions</h1>
          <p className={s.lede}>
            {firmWide
              ? `Every leave approval and rejection across the firm: ${approved} approved, ${rejected} rejected.`
              : `Every approval and rejection you have made: ${approved} approved, ${rejected} rejected.`}
          </p>
        </div>
        <nav className={s.headLinks} aria-label="Related"><Link href={`${basePath}/approvals`} className={s.link}>Back to the queue</Link></nav>
      </header>

      <section className={s.paper}>
        <div className={s.bar}>
          <div className={s.tabs} role="tablist" aria-label="History">
            <button type="button" role="tab" aria-selected={tab === 'actions'} onClick={() => { setTab('actions'); setPage(1); }}>{firmWide ? 'All actions' : 'My actions'}</button>
            <button type="button" role="tab" aria-selected={tab === 'requests'} onClick={() => { setTab('requests'); setPage(1); }}>My requests</button>
          </div>
          <input type="search" className={s.search} value={search} onChange={(e) => change(setSearch)(e.target.value)} placeholder={tab === 'actions' ? 'Search staff or leave type' : 'Search leave type'} aria-label="Search" />
        </div>
        <div className={s.chipsRow} role="group" aria-label="Filter">
          {(tab === 'actions' ? EVENTS : STATUSES).map((f) => {
            const on = (tab === 'actions' ? event : status) === f.k;
            return <button key={f.k} type="button" aria-pressed={on} onClick={() => change(tab === 'actions' ? setEvent : setStatus)(f.k)}>{f.name}</button>;
          })}
          <span className={s.count}>{rows.length} {rows.length === 1 ? 'result' : 'results'}</span>
        </div>

        {rows.length === 0 ? (
          <p className={s.none}>{tab === 'actions' && actions.length === 0 ? (firmWide ? 'Firm-wide approvals and rejections will appear here.' : 'Your approval actions will appear here.') : 'Nothing matches.'}</p>
        ) : tab === 'actions' ? (
          <table className={s.table}>
            <thead>
              <tr><th scope="col">When</th><th scope="col">Staff</th><th scope="col">Leave</th><th scope="col">Dates</th><th scope="col">Decision</th>{firmWide && <th scope="col">By</th>}<th scope="col">Note</th></tr>
            </thead>
            <tbody>
              {shown.map((a) => {
                const m = monthOf(a.timestamp);
                const header = m !== lastMonth;
                lastMonth = m;
                return [
                  header ? <tr key={`m-${m}-${a.requestId}-${a.timestamp}`} className={s.monthRow}><th colSpan={firmWide ? 7 : 6} scope="colgroup">{m}</th></tr> : null,
                  <tr key={`${a.requestId}-${a.timestamp}`}>
                    <th scope="row" data-label="When">{when(a.timestamp)}</th>
                    <td data-label="Staff">{a.staffName || 'Staff'}</td>
                    <td className={s.nowrap} data-label="Leave">{a.leaveType || 'Leave'}</td>
                    <td className={s.nowrap} data-label="Dates">{range(a.startDate, a.endDate)}<small>{a.durationDays} {a.durationDays === 1 ? 'day' : 'days'}</small></td>
                    <td className={s.nowrap} data-label="Decision"><span className={s.tag} data-tone={tone(a.event)}>{label(a.event)}</span></td>
                    {firmWide && <td data-label="By">{a.actorName || '—'}</td>}
                    <td className={s.noteCell} data-label="Note">{a.note || '—'}</td>
                  </tr>,
                ];
              })}
            </tbody>
          </table>
        ) : (
          <table className={s.table}>
            <thead><tr><th scope="col">Sent</th><th scope="col">Leave</th><th scope="col">Dates</th><th scope="col">Status</th><th scope="col">Reason</th></tr></thead>
            <tbody>
              {shown.map((r) => {
                const m = monthOf(r.createdAt);
                const header = m !== lastMonth;
                lastMonth = m;
                return [
                  header ? <tr key={`m-${m}-${r._id}`} className={s.monthRow}><th colSpan={5} scope="colgroup">{m}</th></tr> : null,
                  <tr key={r._id}>
                    <th scope="row" data-label="Sent">{when(r.createdAt)}</th>
                    <td className={s.nowrap} data-label="Leave">{r.leaveType?.name || 'Leave'}</td>
                    <td className={s.nowrap} data-label="Dates">{range(r.startDate, r.endDate)}</td>
                    <td className={s.nowrap} data-label="Status"><span className={s.tag} data-tone={reqTone(r.status)}>{reqLabel(r.status)}</span></td>
                    <td className={s.noteCell} data-label="Reason">{r.reason || '—'}</td>
                  </tr>,
                ];
              })}
            </tbody>
          </table>
        )}
        <Pager page={page} setPage={setPage} total={rows.length} />
      </section>
    </div>
  );
}
