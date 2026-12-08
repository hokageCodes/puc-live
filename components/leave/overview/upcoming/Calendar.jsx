'use client';

import { Empty, Head, tone } from './parts';
import s from './upcoming.module.css';

const DOW = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

function Month({ year, month, today, booked }) {
  const first = new Date(year, month, 1);
  const lead = (first.getDay() + 6) % 7;
  const count = new Date(year, month + 1, 0).getDate();
  const cells = [...Array(lead).fill(null), ...Array.from({ length: count }, (_, i) => i + 1)];
  const msDay = 86400000;
  return (
    <div className={s.month}>
      <p className={s.monthName}>{first.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</p>
      <div className={s.dow} aria-hidden="true">{DOW.map((l, i) => <span key={i}>{l}</span>)}</div>
      <div className={s.days}>
        {cells.map((n, i) => {
          if (!n) return <span key={i} />;
          const idx = Math.round((new Date(year, month, n) - today) / msDay);
          const on = idx >= 0 && idx < 30 && booked[idx];
          return <b key={i} data-on={on} data-today={idx === 0} data-past={idx < 0}>{n}</b>;
        })}
      </div>
    </div>
  );
}

// This month's calendar with booked days filled in, then the leave balances, then each booking written out.
export default function Calendar({ d }) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const months = [{ y: today.getFullYear(), m: today.getMonth() }];
  return (
    <section className={s.card} aria-label="Upcoming leave">
      <Head d={d} />
      {d.upcoming.length === 0 && <Empty d={d} />}
      <div className={s.months}>
        {months.map(({ y, m }) => <Month key={`${y}-${m}`} year={y} month={m} today={today} booked={d.booked} />)}
      </div>
      <div className={s.balances}>
        <p className={s.monthName}>Leave balances</p>
        {d.balances.length === 0 ? (
          <p className={s.lineMeta} style={{ paddingTop: 10 }}>No leave balances found. Contact HR if this is unexpected.</p>
        ) : (
          <ul className={s.balList}>
            {d.balances.map((b) => (
              <li key={b.key}>
                <div className={s.balTop}>
                  <span className={s.lineName}>{b.label}</span>
                  <span className={s.balLeft}>{b.remaining}<small>left</small></span>
                </div>
                <div className={s.balBar} role="img" aria-label={`${b.label}: ${b.used} used, ${b.upcoming} scheduled, ${b.remaining} left of ${b.total}`}>
                  <i data-k="used" style={{ width: `${b.total ? Math.min((b.used / b.total) * 100, 100) : 0}%` }} />
                  <i data-k="sched" style={{ width: `${b.total ? Math.min((b.upcoming / b.total) * 100, 100) : 0}%` }} />
                </div>
                <p className={s.balNums}>Used <b>{b.used}</b> · Scheduled <b>{b.upcoming}</b> · of <b>{b.total}</b></p>
              </li>
            ))}
          </ul>
        )}
      </div>
      {d.upcoming.length > 0 && (
        <ul className={s.legend}>
          {d.upcoming.map((item) => (
            <li key={item.id}><span className={s.lineName}>{item.type}</span><span className={s.lineMeta}>{item.dates}</span><span className={s.tag} data-tone={tone(item)}>{item.status}</span></li>
          ))}
        </ul>
      )}
    </section>
  );
}
