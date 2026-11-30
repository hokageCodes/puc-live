'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { All, Head, Photo, href } from './parts';
import { useProgress } from './useProgress';
import s from './circle.module.css';

export default function Circle({ people }) {
  const stage = useRef(null);
  useProgress(stage, { mode: 'enter' });
  return (
    <section ref={stage} className={s.section}>
      <Head />
      <ul className={s.ring}>
        {people.map((p, i) => (
          <li key={p.id} style={{ '--i': i }}>
            <Link href={href(p)}>
              <span className={s.face}><Photo person={p} /></span>
              <span className={s.name}>{p.name}</span>
              <span className={s.role}>{p.role}</span>
            </Link>
          </li>
        ))}
      </ul>
      <All />
    </section>
  );
}
