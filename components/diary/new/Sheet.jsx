'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Court, DateField, Notes, Notices, Problem, Reference, Status, Time, Title } from './fields';
import Docket from './Docket';
import s from './sheet.module.css';

const CLOSE_MS = 260;

// Like a phone's own "new" sheet: it slides up over the screen, with Cancel and Save on top, and can be dragged down to dismiss.
function MobileSheet({ f, title = 'New diary entry', sub = 'Add a court appearance for your team diary.' }) {
  const router = useRouter();
  const [closing, setClosing] = useState(false);
  const [drag, setDrag] = useState(0);
  const start = useRef(null);
  const timer = useRef(null);

  const close = () => {
    if (closing) return;
    setClosing(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => router.push(f.backHref), window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : CLOSE_MS);
  };
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    const esc = (e) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  });

  const down = (e) => {
    if (e.target.closest('button, a, input, select, textarea')) return;
    start.current = e.clientY;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const move = (e) => { if (start.current !== null) setDrag(Math.max(0, e.clientY - start.current)); };
  const up = () => {
    if (start.current === null) return;
    start.current = null;
    if (drag > 120) close(); else setDrag(0);
  };

  return (
    <div className={s.scrim} data-closing={closing} role="dialog" aria-modal="true" aria-labelledby="sheet-title" onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
      <form
        onSubmit={f.onSubmit}
        className={s.sheet}
        data-closing={closing}
        data-dragging={start.current !== null}
        style={drag ? { translate: `0 ${drag}px` } : undefined}
      >
        <div className={s.grab} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
          <i className={s.handle} aria-hidden="true" />
          <div className={s.bar}>
            <button type="button" className={s.cancel} onClick={close}>Cancel</button>
            <h2 id="sheet-title">{title}</h2>
            <button type="submit" className={s.save} disabled={f.submitting}>{f.submitting ? 'Saving...' : 'Save'}</button>
          </div>
        </div>

        <div className={s.scroll}>
          <p className={s.sub}>{sub}</p>
          <Problem f={f} />
          <Notices f={f} />

          <div className={s.group}><Title f={f} /><Reference f={f} /></div>
          <div className={s.group}><Court f={f} /></div>
          <div className={s.group}><DateField f={f} /><Time f={f} /></div>
          <div className={s.group}><Status f={f} /></div>
          <div className={s.group}><Notes f={f} rows={4} /></div>
          {f.onDelete && <button type="button" className={s.delete} onClick={f.onDelete} disabled={f.submitting}>Delete entry</button>}
        </div>
      </form>
    </div>
  );
}

// Phones get the slide-up sheet; wider screens get the docket.
export default function Entry(props) {
  const [wide, setWide] = useState(null);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 820px)');
    const read = () => setWide(mq.matches);
    read();
    mq.addEventListener('change', read);
    return () => mq.removeEventListener('change', read);
  }, []);
  if (wide === null) return null;
  return wide ? <Docket {...props} /> : <MobileSheet {...props} />;
}
