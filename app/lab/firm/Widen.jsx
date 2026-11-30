'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { BUILDING, TITLE, PARAGRAPHS } from './content';
import { useProgress } from './useProgress';
import s from './widen.module.css';

export default function Widen() {
  const ref = useRef(null);
  useProgress(ref, { mode: 'enter' });
  return (
    <section className={s.section}>
      <h1>{TITLE}</h1>
      <div className={s.copy}>{PARAGRAPHS.map((p) => <p key={p}>{p}</p>)}</div>
      <div ref={ref} className={s.window}>
        <Image src={BUILDING} alt="" fill priority sizes="100vw" />
      </div>
    </section>
  );
}
