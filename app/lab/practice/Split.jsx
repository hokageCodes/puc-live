'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AREAS } from './content';
import { ICONS } from './icons';
import { All, Head, href } from './parts';
import { useProgress } from './useProgress';
import s from './split.module.css';

function Row({ area, index }) {
  const ref = useRef(null);
  useProgress(ref, { mode: 'enter' });
  const Icon = ICONS[index];
  return (
    <li ref={ref} className={s.row}>
      <Link href={href(area)}>
        <span className={s.photo}><Image src={area.image} alt="" fill sizes="(min-width: 900px) 50vw, 100vw" /></span>
        <span className={s.label}>
          <Icon aria-hidden="true" />
          <span>{area.title}</span>
        </span>
      </Link>
    </li>
  );
}

export default function Split() {
  return (
    <section className={s.section}>
      <Head />
      <ul>
        {AREAS.map((a, i) => <Row key={a.id} area={a} index={i} />)}
      </ul>
      <All />
    </section>
  );
}
