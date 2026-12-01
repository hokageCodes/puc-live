'use client';

import { useRef } from 'react';
import { LINE } from './content';
import { Art } from './parts';
import { useProgress } from './useProgress';
import s from './window.module.css';

export default function Window() {
  const ref = useRef(null);
  useProgress(ref, { mode: 'enter' });
  return (
    <section ref={ref} className={s.section}>
      <div className={s.art}><Art /></div>
      <h2>{LINE}</h2>
    </section>
  );
}
