'use client';

import { useState } from 'react';
import Link from 'next/link';
import DecisionSheet from './DecisionSheet';
import s from './approvals.module.css';

const Head = ({ a, basePath }) => (
  <header className={s.head}>
    <div className={s.grow}>
      <p className={s.eyebrow}>Approvals</p>
      <h1 className={s.h1}>Team queue</h1>
      <p className={s.lede}>
        {a.rows.length === 0 ? 'Nothing is waiting on you.' : `${a.rows.length} ${a.rows.length === 1 ? 'request is' : 'requests are'} waiting on you.`}
      </p>
    </div>
    <nav className={s.headLinks} aria-label="Related">
      <Link href={`${basePath}/calendar`} className={s.link}>View calendar impact</Link>
      <Link href={`${basePath}/approvals/history`} className={s.link}>Past decisions</Link>
    </nav>
  </header>
);

const Empty = () => <section className={s.paper}><p className={s.lede}>No pending approvals at this time. All caught up!</p></section>;

const Stage = ({ row }) => <span className={s.tag} data-tone={row.kind === 'withdrawal' ? 'no' : 'wait'}>{row.stage}</span>;

// Every decision button the signed-in person may press on a request.
function Decide({ row, a }) {
  if (row.actions.length === 0) return <span className={s.fine}>No action</span>;
  return (
    <span className={s.decide}>
      {row.actions.map((act) => (
        <button key={act.key} type="button" className={s.act} data-tone={act.tone} onClick={() => a.ask(row, act)}>{act.label}</button>
      ))}
    </span>
  );
}

// What an approver reads before deciding.
function Detail({ row }) {
  const items = [
    ['Reason', row.reason || '—'],
    row.coverage && ['Coverage', row.coverage],
    row.handover && ['Handover notes', row.handover],
    row.withdrawalReason && ['Withdrawal reason', row.withdrawalReason],
    row.note && ['Approver note', row.note],
  ].filter(Boolean);
  return (
    <dl className={s.detail}>
      {items.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
      {row.allowance ? <div><dt>Allowance</dt><dd><span className={s.allow}>{row.allowance}</span></dd></div> : null}
    </dl>
  );
}

// The queue as a table, like the requests page; "Read" opens the reason and notes under the row.
export default function Ledger({ a, basePath }) {
  const [open, setOpen] = useState({});
  return (
    <div className={s.stage}>
      <Head a={a} basePath={basePath} />
      {a.rows.length === 0 ? <Empty /> : (
        <section className={s.paper}>
          <table className={s.table}>
            <thead><tr><th scope="col">Staff</th><th scope="col">Leave</th><th scope="col">Dates</th><th scope="col">Sent</th><th scope="col">Stage</th><th scope="col"><span className={s.sr}>Decide</span></th></tr></thead>
            <tbody>
              {a.rows.map((row) => (
                <FragmentRow key={row.id} row={row} a={a} open={!!open[row.id]} toggle={() => setOpen((o) => ({ ...o, [row.id]: !o[row.id] }))} />
              ))}
            </tbody>
          </table>
        </section>
      )}
      <DecisionSheet a={a} />
    </div>
  );
}
function FragmentRow({ row, a, open, toggle }) {
  return (
    <>
      <tr>
        <th scope="row" data-label="Staff"><div className={s.cell}><span>{row.name}</span><button type="button" className={s.link} aria-expanded={open} onClick={toggle}>{open ? 'Hide details' : 'Read details'}</button></div></th>
        <td className={s.nowrap} data-label="Leave">{row.type}</td>
        <td className={s.nowrap} data-label="Dates">{row.dates}<small>{row.days} working {row.days === 1 ? 'day' : 'days'}</small></td>
        <td className={s.nowrap} data-label="Sent">{row.sent}</td>
        <td className={s.nowrap} data-label="Stage"><Stage row={row} /></td>
        <td className={s.end}><Decide row={row} a={a} /></td>
      </tr>
      {open && <tr className={s.detailRow}><td colSpan={6}><Detail row={row} /></td></tr>}
    </>
  );
}
