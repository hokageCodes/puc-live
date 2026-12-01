'use client';

import { useState } from 'react';
import s from './stamp.module.css';

export default function Stamp() {
  const [n, setN] = useState(0);
  return (
    <section className={s.section} onClick={() => setN(n + 1)}>
      {/* Gives the pressed ink a rough, uneven edge. */}
      <svg width="0" height="0" aria-hidden="true" focusable="false">
        <filter id="ink">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="4" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="7" />
        </filter>
      </svg>
      <div key={n} className={s.stamp}>
        <span className={s.plate} aria-hidden="true" />
        <h1 className={s.mark} aria-label="OUR EXPERTISE">
          <span>OUR</span>
          <span>EXPERTISE</span>
        </h1>
      </div>
      <button type="button" className={s.again} aria-label="Stamp again" onClick={(e) => { e.stopPropagation(); setN(n + 1); }}>↻</button>
    </section>
  );
}
