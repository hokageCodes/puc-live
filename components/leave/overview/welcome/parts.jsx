'use client';

import Link from 'next/link';
import { CalendarDays } from 'lucide-react';
import s from './welcome.module.css';

export const LINE = 'Your balances and upcoming leave at a glance.';

// The two calls to action, the same in every layout.
export function Actions({ d, className = '' }) {
  return (
    <div className={`${s.actions} ${className}`}>
      <button type="button" onClick={d.openModal} className={s.btn}><CalendarDays aria-hidden="true" />Request leave</button>
      <Link href={`${d.basePath}/requests`} className={s.ghost}>View history</Link>
    </div>
  );
}
