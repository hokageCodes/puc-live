'use client';

import Image from 'next/image';
import { BUILDING, CITY, Cta, LIBRARY, LINE, NAME } from './parts';
import s from './floating.module.css';

// Three photo cards at different depths, shifting with the pointer.
const move = (e) => {
  if (e.pointerType !== 'mouse') return;
  const b = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--x', ((e.clientX - b.left) / b.width - 0.5).toFixed(3));
  e.currentTarget.style.setProperty('--y', ((e.clientY - b.top) / b.height - 0.5).toFixed(3));
};

export default function Floating() {
  return (
    <section className={s.stage} onPointerMove={move}>
      <div className={s.words}>
        <h1>{NAME}</h1>
        <p>{LINE}</p>
        <Cta />
      </div>
      <div className={s.scene} aria-hidden="true">
        <span className={s.main}><Image src={BUILDING} alt="" fill priority sizes="(min-width: 900px) 34vw, 70vw" /></span>
        <span className={s.back}><Image src={CITY} alt="" fill sizes="(min-width: 900px) 24vw, 46vw" /></span>
        <span className={s.front}><Image src={LIBRARY} alt="" fill sizes="(min-width: 900px) 22vw, 46vw" /></span>
      </div>
    </section>
  );
}
