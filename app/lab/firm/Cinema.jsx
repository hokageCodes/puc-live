'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { OFFICES } from './content';
import { Details, Head } from './parts';
import { useProgress } from './useProgress';
import c from './shared.module.css';
import s from './cinema.module.css';

function Band({ office, right }) {
  const ref = useRef(null);
  useProgress(ref, { mode: 'pass' });
  return (
    <li ref={ref} className={s.band} data-right={right}>
      <div className={s.photo}>
        <Image src={office.image} alt={`Location at ${office.name}`} fill sizes="100vw" />
      </div>
      <span className={s.city} aria-hidden="true">{office.city}</span>
      <div className={s.card}><Details office={office} photo={false} /></div>
    </li>
  );
}

export default function Cinema() {
  return (
    <section className={c.section}>
      <Head />
      <ul>
        {OFFICES.map((o, i) => <Band key={o.city} office={o} right={i % 2 === 1} />)}
      </ul>
    </section>
  );
}
