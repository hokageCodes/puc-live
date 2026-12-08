'use client';

import { Actions, LINE } from './parts';
import { greeting } from './greet';
import s from './welcome.module.css';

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
        ) : d.balances.map((b) => (
          <li key={b.key} className={s.balCard}>
            <span className={s.balName}>{b.label}</span>
            <div className={s.balBody}>
              <p className={s.balLeft}><b>{b.remaining}</b><span>days left<br />of {b.total}</span></p>
              <div className={s.balBar} role="img" aria-label={`${b.remaining} of ${b.total} days left`}>
                <i style={{ width: `${b.total > 0 ? Math.min((b.remaining / b.total) * 100, 100) : 0}%` }} />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
