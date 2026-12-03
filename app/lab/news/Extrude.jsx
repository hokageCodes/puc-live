'use client';
import { useRef } from 'react';
import { TEXT, TITLE } from './content';
import s from './extrude.module.css';

// The title is solid, raised type. On a mouse, it turns slightly to follow the pointer.
export default function Extrude() {
  const ref = useRef(null);
  const move = (e) => {
    if (e.pointerType !== 'mouse') return;
    const b = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--ry', `${((e.clientX - b.left) / b.width - 0.5) * 14}deg`);
    ref.current.style.setProperty('--rx', `${-((e.clientY - b.top) / b.height - 0.5) * 10}deg`);
  };
  const leave = () => {
    ref.current.style.setProperty('--ry', '0deg');
    ref.current.style.setProperty('--rx', '0deg');
  };
  return (
    <section ref={ref} className={s.section} onPointerMove={move} onPointerLeave={leave}>
      <h1>{TITLE}</h1>
      <p>{TEXT}</p>
    </section>
  );
}
