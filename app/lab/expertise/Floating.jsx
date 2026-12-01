'use client';

import Image from 'next/image';
import { ART, BUILDING, LIBRARY, TITLE } from './content';
import s from './floating.module.css';

// Three photographs at different depths that shift with the pointer.
const move = (e) => {
  if (e.pointerType !== 'mouse') return;
  const b = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--x', ((e.clientX - b.left) / b.width - 0.5).toFixed(3));
  e.currentTarget.style.setProperty('--y', ((e.clientY - b.top) / b.height - 0.5).toFixed(3));
};

export default function Floating() {
  return (
    <section className={s.section} onPointerMove={move}>
      <h1>{TITLE}</h1>
      <div className={s.scene} aria-hidden="true">
        <span className={s.main}><Image src={BUILDING} alt="" fill priority sizes="(min-width: 900px) 34vw, 70vw" /></span>
        <span className={s.back}><Image src={ART} alt="" fill sizes="(min-width: 900px) 20vw, 40vw" /></span>
        <span className={s.front}><Image src={LIBRARY} alt="" fill sizes="(min-width: 900px) 22vw, 46vw" /></span>
      </div>
    </section>
  );
}
