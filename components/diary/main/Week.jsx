'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Pager, { PAGE_SIZE } from './Pager';
import { Cards, Feedback, NewEntry, PopupCalendar, countLabel } from './parts';
import { addDays, fromKey, longDate, todayKey, dayWord } from './entries';
import s from './week.module.css';

// A strip of the week's seven days, each with its number of entries; the chosen day's matters fill the rest.
export default function Week({ p }) {
  const [page, setPage] = useState(0);
  const top = useRef(null);
  const { selectedKey, setSelectedKey, setVisibleMonth } = p;
  const sel = fromKey(selectedKey);
  const start = addDays(selectedKey, -sel.getDay());
  const days = Array.from({ length: 7 }, (_, i) => addDays(start, i));
  const go = (k) => { setSelectedKey(k); setVisibleMonth(fromKey(k)); };
  const today = todayKey();
  const list = p.selected;
  // A new day starts on its first page; deleting entries never leaves you on an empty page.
  useEffect(() => { setPage(0); }, [selectedKey]);
  useEffect(() => { setPage((n) => Math.min(n, Math.max(0, Math.ceil(list.length / PAGE_SIZE) - 1))); }, [list.length]);
  const shown = list.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
  const goPage = (n) => { setPage(n); top.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  const month = fromKey(days[3]).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
  return (
    <section className={s.page}>
      <header className={s.top}>
        <div className={s.week}>
          <button type="button" onClick={() => go(addDays(selectedKey, -7))} aria-label="Previous week"><ChevronLeft aria-hidden="true" /></button>
          <b>{month}</b>
          <button type="button" onClick={() => go(addDays(selectedKey, 7))} aria-label="Next week"><ChevronRight aria-hidden="true" /></button>
          {selectedKey !== today && <button type="button" className={s.today} onClick={() => go(today)}>Today</button>}
        </div>
        <div className={s.actions}><PopupCalendar p={p} label="Month" /><NewEntry /></div>
      </header>

      <div className={s.strip} role="group" aria-label="Days of the week">
        {days.map((k) => {
          const d = fromKey(k);
          const n = p.byDay[k]?.length || 0;
          return (
            <button key={k} type="button" className={s.day} data-selected={k === selectedKey} data-today={k === today} aria-pressed={k === selectedKey}
              aria-label={`${longDate(k)}${n ? `, ${countLabel(n)}` : ''}`} onClick={() => go(k)}>
              <small>{d.toLocaleDateString('en-GB', { weekday: 'short' })}</small>
              <b>{d.getDate()}</b>
              <span className={s.dots}>{n > 0 ? (n > 3 ? <i>{n}</i> : Array.from({ length: n }, (_, i) => <u key={i} />)) : null}</span>
            </button>
          );
        })}
      </div>

      <div ref={top} className={s.heading}>
        <h2>{longDate(selectedKey)}</h2>
        {dayWord(selectedKey) && <em>{dayWord(selectedKey)}</em>}
        {!p.loading && !p.error && list.length > 0 && <span>{countLabel(list.length)}</span>}
      </div>
      <Feedback p={p} count={list.length} />
      {!p.loading && !p.error && list.length > 0 && <Cards p={p} list={shown} />}
      {!p.loading && !p.error && <Pager page={page} total={list.length} onPage={goPage} />}
    </section>
  );
}
