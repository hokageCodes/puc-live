'use client';

import { Actions } from '../welcome/parts';
import { greeting } from '../welcome/greet';
import s from './agenda.module.css';

export { Actions, greeting };

export const hello = (d, now = new Date()) => `${greeting(now)}${d.firstName ? `, ${d.firstName}` : ''}`;

export const soon = (n) => (n <= 0 ? 'Today' : n === 1 ? 'Tomorrow' : `In ${n} days`);

// Today's date as a small calendar leaf. `--leaf` sets its width.
export function Leaf({ size = 120, tilt = true }) {
  const now = new Date();
  return (
    <div className={s.leaf} style={{ '--leaf': `${size}px`, rotate: tilt ? '-2deg' : '0deg' }} aria-hidden="true">
      <span>{now.toLocaleDateString('en-GB', { month: 'short' })}</span>
      <b>{now.getDate()}</b>
      <i>{now.toLocaleDateString('en-GB', { weekday: 'long' })}</i>
    </div>
  );
}

// Used / booked / free, as one bar. Used and booked are shares of the allowance.
export function Bar({ b, tall = false }) {
  const w = (n) => (b.total > 0 ? Math.min((n / b.total) * 100, 100) : 0);
  return (
    <div className={s.bar} data-tall={tall} role="img" aria-label={`${b.used} used, ${b.upcoming} booked, ${b.remaining} left of ${b.total} days`}>
      <i style={{ width: `${w(b.used)}%` }} />
      <i data-k="booked" style={{ width: `${w(b.upcoming)}%` }} />
    </div>
  );
}

export function Key() {
  return (
    <p className={s.key} aria-hidden="true">
      <span><i />Used</span><span><i data-k="booked" />Booked</span><span><i data-k="free" />Free</span>
    </p>
  );
}

export function NoBalances() {
  return <p className={s.muted}>No leave balances found. Contact HR if this is unexpected.</p>;
}

// Thirty cells, one a day, lit where leave is booked. The first is today.
export function Strip({ d }) {
  const first = new Date();
  first.setHours(0, 0, 0, 0);
  return (
    <div className={s.strip} role="img" aria-label={`${d.booked.filter(Boolean).length} of the next 30 days are booked`}>
      {d.booked.map((on, i) => {
        const day = new Date(first);
        day.setDate(first.getDate() + i);
        return <i key={i} data-on={on} data-today={i === 0} data-wk={[0, 6].includes(day.getDay())} title={day.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })} />;
      })}
    </div>
  );
}

export function UpList({ d, compact = false }) {
  if (d.upcoming.length === 0) {
    return (
      <div className={s.none}>
        <p>Nothing booked in the next 30 days.</p>
        <button type="button" onClick={d.openModal} className={s.link}>Request leave</button>
      </div>
    );
  }
  return (
    <ul className={s.up} data-compact={compact}>
      {d.upcoming.map((u) => (
        <li key={u.id}>
          <span className={s.chip} aria-hidden="true"><b>{u.day}</b>{u.month}</span>
          <span className={s.upText}>
            <span>{u.type}</span>
            <small>{u.dates} · {u.days} {u.days === 1 ? 'day' : 'days'}</small>
          </span>
          <span className={s.upEnd}>
            <em>{soon(u.startsIn)}</em>
            <span className={s.tag} data-tone={u.status === 'Approved' ? undefined : 'wait'}>{u.status}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
