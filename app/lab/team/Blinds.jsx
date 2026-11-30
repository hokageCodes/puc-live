'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { All, Head, Photo, href } from './parts';
import { useProgress } from './useProgress';
import s from './blinds.module.css';

function Person({ person, index }) {
  const ref = useRef(null);
  useProgress(ref, { mode: 'enter' });
  return (
    <li ref={ref} style={{ '--i': index }}>
      <Link href={href(person)}>
        <span className={s.frame}><Photo person={person} /></span>
        <span className={s.name}>{person.name}</span>
        <span className={s.role}>{person.role}</span>
      </Link>
    </li>
  );
}

export default function Blinds({ people }) {
  return (
    <section className={s.section}>
      <Head />
      <ul className={s.grid}>
        {people.map((p, i) => <Person key={p.id} person={p} index={i} />)}
      </ul>
      <All />
    </section>
  );
}
