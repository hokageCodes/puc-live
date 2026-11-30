'use client';

import { useRef } from 'react';
import Icon from './Icon';
import { TITLE, VALUES } from './content';
import { useProgress } from './useProgress';
import s from './staircase.module.css';

export default function Staircase() {
  const stage = useRef(null);
  useProgress(stage, { mode: 'enter' });
  return (
    <section ref={stage} className={s.section}>
      <h2 className={s.title}>{TITLE}</h2>
      <ol className={s.steps}>
        {VALUES.map((v, i) => (
          <li key={v.title} style={{ '--i': i }}>
            <Icon index={i} className={s.art} />
            <div className={s.step}>
              <h3>{v.title}</h3>
              <p>{v.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
