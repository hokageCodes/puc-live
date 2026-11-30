'use client';

import { useRef } from 'react';
import { ITEMS } from './content';
import { Library } from './parts';
import { useProgress } from './useProgress';
import s from './openbook.module.css';

export default function OpenBook() {
  const ref = useRef(null);
  useProgress(ref, { mode: 'enter', query: '(min-width: 760px)' });
  return (
    <section className={s.section}>
      <div className={s.backdrop}><Library /></div>
      <div ref={ref} className={s.book}>
        {ITEMS.map((x) => (
          <div key={x.title} className={s.page}>
            <h2>{x.title}</h2>
            <p>{x.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
