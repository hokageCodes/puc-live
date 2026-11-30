'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { All, Head, Photo, href } from './parts';
import { useProgress } from './useProgress';
import s from './introductions.module.css';

export default function Introductions({ people }) {
  const stage = useRef(null);
  useProgress(stage, { query: '(min-width: 900px)' });
  const n = people.length;

  // A focused link scrolls to the moment that person is on screen.
  const show = (i) => () => {
    const el = stage.current;
    if (!el.hasAttribute('data-live')) return;
    requestAnimationFrame(() => {
      const box = el.getBoundingClientRect();
      const travel = box.height - (window.innerHeight - 73);
      window.scrollTo({ top: box.top + window.scrollY - 73 + (travel * (i + 0.5)) / n, behavior: 'instant' });
    });
  };

  return (
    <section className={s.section}>
      <Head />
      <div ref={stage} className={s.stage} style={{ '--n': n }}>
        <ul className={s.pin}>
          {people.map((p, i) => (
            <li key={p.id} style={{ '--i': i }}>
              <Link href={href(p)} onFocus={show(i)}>
                <span className={s.words}>
                  <span className={s.name}>{p.name}</span>
                  <span className={s.role}>{p.role}</span>
                </span>
                <span className={s.frame}><Photo person={p} /></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <All />
    </section>
  );
}
