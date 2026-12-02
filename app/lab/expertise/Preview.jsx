'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AREAS } from './content';
import s from './preview.module.css';

export default function Preview() {
  const root = useRef(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const o = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(Number(e.target.dataset.i))), { rootMargin: '-45% 0px -45% 0px' });
    root.current.querySelectorAll('[data-i]').forEach((el) => o.observe(el));
    return () => o.disconnect();
  }, []);
  return (
    <section ref={root} className={s.section}>
      <div className={s.stage} aria-hidden="true">
        {AREAS.map((a, i) => <span key={a.id} data-on={active === i}><Image src={a.image} alt="" fill sizes="45vw" /></span>)}
        <em>{AREAS[active].n}</em>
      </div>
      <ol>
        {AREAS.map((a, i) => (
          <li key={a.id} id={a.id} data-i={i} data-on={active === i}>
            <span className={s.thumb}><Image src={a.image} alt={a.title} fill sizes="90vw" /></span>
            <h2>{a.title}</h2><p>{a.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
