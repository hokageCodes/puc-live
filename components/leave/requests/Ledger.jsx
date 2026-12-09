'use client';

import { Acts, Chain, Empty, Head, Pager, Paper, Tag, days, info, range, submitted } from './shared';
import s from './requests.module.css';

function Row({ req, r }) {
  const n = days(req);
  return (
    <>
      <tr>
        <th scope="row" data-label="Leave">
          <div className={s.leaveCell}><span>{req.leaveType?.name || 'Leave'}</span>{req.reason ? <small>{req.reason}</small> : null}</div>
        </th>
        <td className={s.nowrap} data-label="Dates">{range(req)}<small>{n} {n === 1 ? 'day' : 'days'}</small></td>
        <td className={s.nowrap} data-label="Status"><Tag req={req} /></td>
        <td className={s.nowrap} data-label="With">{info(req).with}</td>
        <td className={s.nowrap} data-label="Submitted">{submitted(req)}</td>
        <td className={s.end}><Acts req={req} r={r} /></td>
      </tr>
      {r.expanded[req._id] && <tr className={s.chainRow}><td colSpan={6}><Chain req={req} /></td></tr>}
    </>
  );
}

const FILTERS = [
  { k: 'all', name: 'All' },
  { k: 'pending', name: 'In progress' },
  { k: 'approved', name: 'Approved' },
  { k: 'closed', name: 'Declined & closed' },
];

// Year tabs and status chips above the table.
function Filters({ r }) {
  const all = r.years.reduce((sum, y) => sum + y.n, 0);
  return (
    <div className={s.filters}>
      <div className={s.tabs} role="tablist" aria-label="Year">
        <button type="button" role="tab" aria-selected={r.year === 'all'} onClick={() => r.setYear('all')}>All years<small>{all}</small></button>
        {r.years.map((y) => (
          <button key={y.year} type="button" role="tab" aria-selected={r.year === y.year} onClick={() => r.setYear(y.year)}>{y.year}<small>{y.n}</small></button>
        ))}
      </div>
      <div className={s.statusChips} role="group" aria-label="Status">
        {FILTERS.map((f) => (
          <button key={f.k} type="button" aria-pressed={r.filter === f.k} onClick={() => r.setFilter(f.k)}>{f.name}</button>
        ))}
      </div>
    </div>
  );
}

// The leave history as a table: filtered by year and status, grouped by the year the leave falls in, the approval chain opening under a row.
export default function Ledger({ r }) {
  const clean = r.year === 'all' && r.filter === 'all';
  if (r.requests.length === 0 && clean) return <div className={s.stage}><Head r={r} /><Empty r={r} /></div>;
  let lastYear = null;
  return (
    <div className={s.stage}>
      <Head r={r} />
      <Paper className={r.fetching ? s.busy : ''}>
        <Filters r={r} />
        {r.requests.length === 0 ? (
          <p className={s.none}>No requests match.{' '}<button type="button" className={s.link} onClick={() => { r.setYear('all'); r.setFilter('all'); }}>Clear filters</button></p>
        ) : (
          <table className={s.table}>
            <thead>
              <tr><th scope="col">Leave</th><th scope="col">Dates</th><th scope="col">Status</th><th scope="col">With</th><th scope="col">Submitted</th><th scope="col"><span className={s.sr}>Actions</span></th></tr>
            </thead>
            <tbody>
              {r.requests.map((req) => {
                const y = new Date(req.startDate).getUTCFullYear();
                const header = r.year === 'all' && y !== lastYear;
                lastYear = y;
                return [
                  header ? <tr key={`y${y}-${req._id}`} className={s.yearRow}><th colSpan={6} scope="colgroup">{y}</th></tr> : null,
                  <Row key={req._id} req={req} r={r} />,
                ];
              })}
            </tbody>
          </table>
        )}
        <Pager r={r} />
      </Paper>
    </div>
  );
}
