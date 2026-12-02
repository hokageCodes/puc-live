'use client';
import { useRef } from 'react';
import { BODY, TITLE } from './content';
import { useProgress } from './useProgress';
import s from './echo.module.css';

export default function Echo() {
  const ref = useRef(null);
  useProgress(ref, { mode: 'pin' });
  return (
    <section ref={ref} className={s.stage}>
      <div className={s.pin}>
        <div className={s.echoes} aria-hidden="true">
          {Array.from({ length: 7 }, (_, i) => <span key={i} style={{ '--i': i }}>{TITLE}</span>)}
        </div>
        <h1>{TITLE}</h1>
        <p>{BODY}</p>
      </div>
    </section>
  );
}
