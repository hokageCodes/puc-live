'use client';

import { useEffect, useRef, useState } from 'react';
import { CalendarDays, X } from 'lucide-react';
import MonthCalendar from './MonthCalendar';
import s from './popup.module.css';

// A button that opens the month calendar as a small pop-up, so it is only on screen when wanted.
export default function CalendarPopup({ month, onMonth, selectedKey, onSelect, byDay, label = 'Calendar', className = '' }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const esc = (e) => { if (e.key === 'Escape') { setOpen(false); trigger.current?.focus(); } };
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [open]);

  return (
    <>
      <button ref={trigger} type="button" className={`${s.trigger} ${className}`} onClick={() => setOpen(true)} aria-haspopup="dialog">
        <CalendarDays aria-hidden="true" /> <span>{label}</span>
      </button>
      {open && (
        <div className={s.overlay} role="dialog" aria-modal="true" aria-label="Choose a day" onMouseDown={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
          <div className={s.panel}>
            <button type="button" className={s.close} onClick={() => { setOpen(false); trigger.current?.focus(); }} aria-label="Close calendar"><X aria-hidden="true" /></button>
            <MonthCalendar month={month} onMonth={onMonth} selectedKey={selectedKey} byDay={byDay} onSelect={(k) => { onSelect(k); setOpen(false); }} />
          </div>
        </div>
      )}
    </>
  );
}
