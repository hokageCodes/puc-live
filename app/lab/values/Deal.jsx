'use client';

import { useRef } from 'react';
import { VALUES } from './content';
import { Head, Icon } from './parts';
import { useProgress } from './useProgress';
import c from './cards.module.css';
import s from './deal.module.css';

export default function Deal() {
  const stage = useRef(null);
  useProgress(stage, { mode: 'enter', query: '(min-width: 900px)' });
  return (
    <section className={c.section}>
      <Head />
      <ul ref={stage} className={s.table}>
        {VALUES.map((v, i) => (
          <li key={v.title} style={{ '--i': i }}>
            <Icon index={i} />
            <h3>{v.title}</h3>
            <p>{v.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
