'use client';
import Image from 'next/image';
import { AREAS } from './content';
import s from './tilt.module.css';

const lean = (e) => {
  if (e.pointerType !== 'mouse') return;
  const b = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--ry', `${(((e.clientX - b.left) / b.width - 0.5) * 12).toFixed(2)}deg`);
  e.currentTarget.style.setProperty('--rx', `${((0.5 - (e.clientY - b.top) / b.height) * 9).toFixed(2)}deg`);
};
const rest = (e) => { e.currentTarget.style.removeProperty('--rx'); e.currentTarget.style.removeProperty('--ry'); };

export default function Tilt() {
  return (
    <section className={s.section}>
      <ul>
        {AREAS.map((a) => (
          <li key={a.id} id={a.id} onPointerMove={lean} onPointerLeave={rest}>
            <article>
              <div className={s.photo}><Image src={a.image} alt={a.title} fill sizes="(min-width: 900px) 360px, 92vw" />
                <h2>{a.title}</h2></div>
              <p>{a.text}</p>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
