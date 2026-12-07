'use client';

import { fromKey, plural, toDayKey, todayKey } from './entries';
import s from './calendar.module.css';

// A month grid with a small badge on days that have entries. "compact" makes every cell small.
export default function MonthCalendar({ month, onMonth, selectedKey, onSelect, byDay, compact = false }) {
  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const cells = [...Array(first.getDay()).fill(null), ...Array.from({ length: days }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1))];
  while (cells.length % 7) cells.push(null);
  const label = month.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
  const today = todayKey();
  const step = (n) => onMonth(new Date(month.getFullYear(), month.getMonth() + n, 1));

  return (
    <div className={s.cal} data-compact={compact}>
      <div className={s.head}>
        <button type="button" onClick={() => step(-1)} aria-label="Previous month">‹</button>
        <b aria-live="polite">{label}</b>
        <button type="button" onClick={() => step(1)} aria-label="Next month">›</button>
      </div>
      <div className={s.week} aria-hidden="true">{['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <span key={i}>{d}</span>)}</div>
      <div className={s.grid}>
        {cells.map((cell, i) => {
          if (!cell) return <span key={`e${i}`} className={s.blank} />;
          const key = toDayKey(cell);
          const n = byDay[key]?.length || 0;
          return (
            <button
              key={key}
              type="button"
              className={s.day}
              data-selected={key === selectedKey}
              data-today={key === today}
              data-has={n > 0}
              aria-pressed={key === selectedKey}
              aria-label={`${fromKey(key).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}${n ? `, ${plural(n, 'entry', 'entries')}` : ''}`}
              onClick={() => onSelect(key)}
            >
              {cell.getDate()}
              {n > 0 && <i>{n}</i>}
            </button>
          );
        })}
      </div>
      <button type="button" className={s.today} onClick={() => { onMonth(new Date()); onSelect(today); }}>Today</button>
    </div>
  );
}
