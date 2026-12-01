'use client';

import { LINE } from './content';
import { Art } from './parts';
import s from './gallery.module.css';

// The painting hangs as a framed work that turns a little towards the pointer.
const lean = (e) => {
  if (e.pointerType !== 'mouse') return;
  const b = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--ry', `${(((e.clientX - b.left) / b.width - 0.5) * 18).toFixed(2)}deg`);
  e.currentTarget.style.setProperty('--rx', `${((0.5 - (e.clientY - b.top) / b.height) * 10).toFixed(2)}deg`);
};

export default function Gallery() {
  return (
    <section className={s.section} onPointerMove={lean}>
      <h2>{LINE}</h2>
      <div className={s.wall}>
        <div className={s.frame}>
          <div className={s.canvas}><Art sizes="(min-width: 900px) 460px, 85vw" /></div>
        </div>
      </div>
    </section>
  );
}
