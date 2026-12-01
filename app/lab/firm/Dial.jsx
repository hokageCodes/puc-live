'use client';

import { useState } from 'react';
import { EVENTS } from './content';
import s from './dial.module.css';

export default function Dial() {
  const [active, setActive] = useState(0);
  return (
    <section className={s.section}>
      <h2>Our Journey</h2>
      <div className={s.years}>
        {EVENTS.map((e, i) => (
          <button key={e.year} type="button" aria-pressed={active === i} onClick={() => setActive(i)}>{e.year}</button>
        ))}
      </div>
      <div className={s.stage} aria-live="polite">
        {EVENTS.map((e, i) => (
          <div key={e.year} data-on={active === i} data-before={i < active}>
            <span aria-hidden="true">{e.year}</span>
            <p>{e.event}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
