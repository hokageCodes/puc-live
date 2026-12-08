'use client';

import { Actions, LINE } from './parts';
import { greeting } from './greet';
import s from './welcome.module.css';

// The first section of the overview: today's date as a calendar leaf, the greeting beside it, then the two actions.
export default function Welcome({ d }) {
  const now = new Date();
  return (
    <section className={`${s.board} ${s.leafRow}`} aria-labelledby="welcome-title">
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
    </section>
  );
}
