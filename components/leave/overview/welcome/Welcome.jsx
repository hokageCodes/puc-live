'use client';

import { Actions, LINE } from './parts';
import { greeting } from './greet';
import s from './welcome.module.css';

// One square for each day of the allowance (or each few days, when the allowance is large): used, booked, still free.
const pips = (b) => {
  const unit = b.total > 30 ? Math.ceil(b.total / 30) : 1;
  const n = Math.max(Math.ceil(b.total / unit), 0);
  const used = Math.min(Math.round(b.used / unit), n);
  const booked = Math.min(Math.round(b.upcoming / unit), n - used);
  return { unit, list: Array.from({ length: n }, (_, i) => (i < used ? 'used' : i < used + booked ? 'booked' : 'free')) };
};

// The first section of the overview: today's date as a calendar leaf, the greeting beside it, the two actions, then the leave balances as cards.
export default function Welcome({ d }) {
  const now = new Date();
  return (
    <section className={s.board} aria-labelledby="welcome-title">
      <div className={s.leafRow}>
      <div className={s.leaf} aria-hidden="true">
        <span className={s.leafTop}>{now.toLocaleDateString('en-GB', { month: 'short' })}</span>
        <b>{now.getDate()}</b>
        <span className={s.leafDay}>{now.toLocaleDateString('en-GB', { weekday: 'long' })}</span>
      </div>
      <div className={s.leafText}>
        <p className={s.eyebrow}>Leave Portal</p>
        <h1 id="welcome-title" className={s.title}>{greeting(now)}{d.firstName ? `, ${d.firstName}` : ''}</h1>
        <p className={s.lede}>{LINE}</p>
        <Actions d={d} />
      </div>
      </div>
      <ul className={s.cards} aria-label="Leave balances">
        {d.balances.length === 0 ? (
          <li className={s.noBal}>No leave balances found. Contact HR if this is unexpected.</li>
        ) : d.balances.map((b) => {
          const { unit, list } = pips(b);
          return (
            <li key={b.key} className={s.balCard}>
              <span className={s.balName}>{b.label}</span>
              <div className={s.balBody}>
                <p className={s.balLeft}><b>{b.remaining}</b><span>days left</span></p>
                <div className={s.pips} role="img" aria-label={`${b.label}: ${b.used} used, ${b.upcoming} scheduled, ${b.remaining} left of ${b.total}`}>
                  {list.map((k, i) => <i key={i} data-k={k} />)}
                </div>
                <p className={s.balNums}><span><i data-k="used" />{b.used} used</span><span><i data-k="booked" />{b.upcoming} booked</span><span>of {b.total}</span></p>
                {unit > 1 && <p className={s.unit}>1 square = {unit} days</p>}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
