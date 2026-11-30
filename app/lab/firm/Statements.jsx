'use client';

import { useRef } from 'react';
import { ITEMS } from './content';
import { Library } from './parts';
import { useProgress } from './useProgress';
import s from './statements.module.css';

function Statement({ item }) {
  const ref = useRef(null);
  useProgress(ref, { mode: 'enter' });
  const words = item.text.split(' ');
  return (
    <div ref={ref} className={s.block}>
      <h2>{item.title}</h2>
      <p style={{ '--n': words.length }}>
        {words.map((w, i) => <span key={i} style={{ '--i': i }}>{w} </span>)}
      </p>
    </div>
  );
}

export default function Statements() {
  return (
    <section className={s.section}>
      <Statement item={ITEMS[0]} />
      <div className={s.strip}><Library /></div>
      <Statement item={ITEMS[1]} />
    </section>
  );
}
