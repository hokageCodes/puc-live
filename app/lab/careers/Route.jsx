'use client';
import { useRef } from 'react';
import Link from 'next/link';
import { BODY, LINK, TITLE } from './content';
import { useProgress } from './useProgress';
import s from './route.module.css';

// Three stops on the page's own list of roles, taken in the order a career moves.
const D = 'M10 270 H128 Q140 270 140 258 V202 Q140 190 152 190 H248 Q260 190 260 178 V122 Q260 110 272 110 H368 Q380 110 380 98 V30';
const STOPS = [
  { label: 'Internship Program', x: 75, y: 270, t: 0.1 },
  { label: 'Fresh Counsel', x: 200, y: 190, t: 0.44 },
  { label: 'Experienced Counsel', x: 320, y: 110, t: 0.77 },
];

export default function Route() {
  const ref = useRef(null);
  useProgress(ref, { mode: 'pin', query: '(min-width: 900px)' });
  return (
    <section ref={ref} className={s.section}>
      <div className={s.stage}>
        <div className={s.copy}>
          <h1>{TITLE}</h1>
          <p>{BODY}</p>
          <Link href={LINK.href}>{LINK.label} <span aria-hidden="true">→</span></Link>
        </div>
        <div className={s.route} aria-hidden="true">
          <svg viewBox="0 0 400 300">
            <path d={D} className={s.track} pathLength="1" />
            <path d={D} className={s.line} pathLength="1" />
          </svg>
          {STOPS.map((p) => (
            <span key={p.label} className={s.stop} style={{ left: `${p.x / 4}%`, top: `${p.y / 3}%`, '--t': p.t }}>
              <i /><b>{p.label}</b>
            </span>
          ))}
          <span className={s.end} style={{ left: '95%', top: '10%' }}>↗</span>
        </div>
      </div>
    </section>
  );
}
