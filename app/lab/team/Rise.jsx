'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { All, Face, Head, href } from './parts';
import { useProgress } from './useProgress';
import c from './cards.module.css';
import s from './rise.module.css';

function Card({ person, index }) {
  const ref = useRef(null);
  useProgress(ref, { mode: 'enter' });
  return (
    <li ref={ref} className={s.item} style={{ '--i': index }}>
      <Link href={href(person)} className={`${c.card} ${s.card}`}>
        <Face person={person} />
      </Link>
    </li>
  );
}

export default function Rise({ people }) {
  return (
    <section className={c.section}>
      <Head />
      <ul className={c.grid}>
        {people.map((p, i) => <Card key={p.id} person={p} index={i} />)}
      </ul>
      <All />
    </section>
  );
}
