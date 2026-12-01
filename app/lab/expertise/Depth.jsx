'use client';

import Image from 'next/image';
import { BUILDING, LIBRARY, TITLE } from './content';
import s from './depth.module.css';

// Two large photographs lean towards the pointer; the title stands forward of them.
const lean = (e) => {
  if (e.pointerType !== 'mouse') return;
  const b = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--ry', `${(((e.clientX - b.left) / b.width - 0.5) * 14).toFixed(2)}deg`);
  e.currentTarget.style.setProperty('--rx', `${((0.5 - (e.clientY - b.top) / b.height) * 9).toFixed(2)}deg`);
};
const rest = (e) => {
  e.currentTarget.style.removeProperty('--rx');
  e.currentTarget.style.removeProperty('--ry');
};

export default function Depth() {
  return (
    <section className={s.section} onPointerMove={lean} onPointerLeave={rest}>
      <div className={s.scene}>
        <span className={s.back}><Image src={LIBRARY} alt="" fill sizes="(min-width: 900px) 40vw, 60vw" /></span>
        <span className={s.main}><Image src={BUILDING} alt="" fill priority sizes="(min-width: 900px) 70vw, 94vw" /></span>
        <h1>{TITLE}</h1>
      </div>
    </section>
  );
}
