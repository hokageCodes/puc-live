'use client';

import { useRef } from 'react';
import { EVENTS } from './content';
import RouteBand from './RouteBand';
import { useProgress } from './useProgress';
import s from './climb.module.css';

export default function Climb() {
  const ref = useRef(null);
  useProgress(ref, { mode: 'enter' });
  return (
    <>
      <section ref={ref} className={s.section}>
        <h2>Our Journey</h2>
        <ol>
          {EVENTS.map((e, i) => (
            <li key={e.year} style={{ '--i': i }}>
              <h3>{e.year}</h3>
              <p>{e.event}</p>
            </li>
          ))}
        </ol>
      </section>
      <RouteBand />
    </>
  );
}
