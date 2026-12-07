'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import CalendarPopup from './CalendarPopup';
import EntryCard from './EntryCard';
import { addDays, dayWord, diaryBase, longDate, plural, todayKey } from './entries';
import s from './parts.module.css';

export const useNewHref = () => `${diaryBase(usePathname())}/new`;

export function NewEntry({ className = '' }) {
  return (
    <Link href={useNewHref()} className={`${s.new} ${className}`}>
      <Plus aria-hidden="true" /> <span>New entry</span>
    </Link>
  );
}

// Previous day, the day itself, next day, and a way back to today.
export function DayNav({ p }) {
  const { selectedKey, setSelectedKey, setVisibleMonth } = p;
  const go = (key) => { setSelectedKey(key); setVisibleMonth(new Date(`${key}T12:00:00`)); };
  const word = dayWord(selectedKey);
  return (
    <div className={s.daynav}>
      <button type="button" onClick={() => go(addDays(selectedKey, -1))} aria-label="Previous day"><ChevronLeft aria-hidden="true" /></button>
      <div>
        {word && <em>{word}</em>}
        <h2>{longDate(selectedKey)}</h2>
      </div>
      <button type="button" onClick={() => go(addDays(selectedKey, 1))} aria-label="Next day"><ChevronRight aria-hidden="true" /></button>
      {selectedKey !== todayKey() && <button type="button" className={s.back} onClick={() => go(todayKey())}>Today</button>}
    </div>
  );
}

export function PopupCalendar({ p, label }) {
  return <CalendarPopup month={p.visibleMonth} onMonth={p.setVisibleMonth} selectedKey={p.selectedKey} onSelect={p.setSelectedKey} byDay={p.byDay} label={label} />;
}

// Loading, error and empty messages, using the diary's own wording.
export function Feedback({ p, count }) {
  if (p.loading) return <div className={s.note}>Loading entries…</div>;
  if (p.error) return <div className={`${s.note} ${s.bad}`} role="alert">{p.error}</div>;
  if (count === 0) {
    return (
      <div className={s.note}>
        {p.hasAny ? 'No entries on this day. Pick another date or add a new entry.' : 'No diary entries yet. Use New entry to add one.'}
        <NewEntry className={s.inline} />
      </div>
    );
  }
  return null;
}

export function Cards({ p, list, className = '' }) {
  return (
    <div className={`${s.cards} ${className}`}>
      {list.map((e) => <EntryCard key={e._id} entry={e} onDeleted={p.onRemoved} disabled={p.loading} />)}
    </div>
  );
}

export const countLabel = (n) => plural(n, 'entry', 'entries');
