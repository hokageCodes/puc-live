'use client';
import { useRef } from 'react';
import Image from 'next/image';
import { AREAS } from './content';
import s from './rail.module.css';

export default function Rail() {
  const rail = useRef(null);
  const go = (d) => rail.current.scrollBy({ left: d * rail.current.firstElementChild.getBoundingClientRect().width, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  return (
    <section className={s.section}>
      <ol ref={rail} tabIndex={0} aria-label="Practice areas">
        {AREAS.map((a) => (
          <li key={a.id} id={a.id}>
            <span className={s.photo}><Image src={a.image} alt={a.title} fill sizes="(min-width: 900px) 40vw, 86vw" /><b>{a.n}</b></span>
            <h2>{a.title}</h2><p>{a.text}</p>
          </li>
        ))}
      </ol>
      <div className={s.arrows}><button type="button" aria-label="Previous" onClick={() => go(-1)}>←</button><button type="button" aria-label="Next" onClick={() => go(1)}>→</button></div>
    </section>
  );
}
