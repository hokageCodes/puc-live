'use client';

import { useState } from 'react';
import { VALUES } from './content';
import { Head, Icon } from './parts';
import c from './cards.module.css';
import s from './cube.module.css';

export default function Cube() {
  const [turned, setTurned] = useState(null);
  return (
    <section className={c.section}>
      <Head />
      <ul className={c.grid}>
        {VALUES.map((v, i) => (
          <li key={v.title} className={s.item} data-turned={turned === i}>
            <div className={s.cube}>
              <div className={s.front}>
                <Icon index={i} />
                <h3>{v.title}</h3>
              </div>
              <div className={s.top}>
                <p>{v.description}</p>
              </div>
            </div>
            <button type="button" aria-label={v.title} aria-pressed={turned === i} onClick={() => setTurned(turned === i ? null : i)} />
          </li>
        ))}
      </ul>
    </section>
  );
}
