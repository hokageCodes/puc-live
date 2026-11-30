'use client';

import { useState } from 'react';
import Icon from './Icon';
import { TITLE, VALUES } from './content';
import s from './flip.module.css';

export default function Flip() {
  const [turned, setTurned] = useState(null);
  return (
    <section className={s.section}>
      <h2 className={s.title}>{TITLE}</h2>
      <ul className={s.cards}>
        {VALUES.map((v, i) => (
          <li key={v.title} data-turned={turned === i}>
            <div className={s.card}>
              <div className={s.front}>
                <Icon index={i} className={s.art} />
                <h3>{v.title}</h3>
                <span className={s.plus} aria-hidden="true">+</span>
              </div>
              <div className={s.back}>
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
