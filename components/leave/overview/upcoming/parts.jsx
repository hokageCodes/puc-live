'use client';

import { CalendarDays } from 'lucide-react';
import s from './upcoming.module.css';

export const SUB = 'Approved and pending days off scheduled over the next 30 days.';
export const EMPTY = "No upcoming leave on the books. Request time off whenever you're ready.";

export const tone = (item) => (item.status === 'Approved' ? undefined : 'wait');

export function Empty({ d }) {
  return (
    <div className={s.empty}>
      <p>{EMPTY}</p>
      <button type="button" onClick={d.openModal} className={s.btn}><CalendarDays aria-hidden="true" />Request leave</button>
    </div>
  );
}

export const Head = ({ d, title = 'Upcoming leave' }) => (
  <div className={s.head}>
    <p className={s.eyebrow}>{title}</p>
    <p className={s.sub}>{SUB}</p>
  </div>
);
