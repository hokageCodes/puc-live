'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AREAS } from './content';
import { All, Head, href } from './parts';
import s from './filmstrip.module.css';

export default function Filmstrip() {
  const rail = useRef(null);
  const move = (dir) => {
    const step = rail.current.firstElementChild.getBoundingClientRect().width + 20;
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    rail.current.scrollBy({ left: dir * step, behavior: smooth ? 'smooth' : 'instant' });
  };
  return (
    <section className={s.section}>
      <Head />
      <ul ref={rail} className={s.rail}>
        {AREAS.map((a) => (
          <li key={a.id}>
            <Link href={href(a)}>
              <span className={s.photo}><Image src={a.image} alt="" fill sizes="(min-width: 900px) 34vw, 78vw" /></span>
              <span className={s.name}>{a.title}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className={s.arrows}>
        <button type="button" onClick={() => move(-1)} aria-label="Previous">←</button>
        <button type="button" onClick={() => move(1)} aria-label="Next">→</button>
      </div>
      <All />
    </section>
  );
}
