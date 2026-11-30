'use client';

import { useState } from 'react';
import { ITEMS } from './content';
import { Library } from './parts';
import s from './toggle.module.css';

export default function Toggle() {
  const [active, setActive] = useState(0);
  return (
    <section className={s.section}>
      <div className={s.photo}><Library /></div>
      <div className={s.panel}>
        <div className={s.switch}>
          {ITEMS.map((x, i) => (
            <button key={x.title} type="button" aria-pressed={active === i} onClick={() => setActive(i)}>{x.title}</button>
          ))}
        </div>
        {/* Both stay in the page, stacked, so neither is hidden from search engines. */}
        <div className={s.texts} aria-live="polite">
          {ITEMS.map((x, i) => (
            <div key={x.title} data-on={active === i}>
              <h2>{x.title}</h2>
              <p>{x.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
