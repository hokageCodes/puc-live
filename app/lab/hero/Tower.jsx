'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { BUILDING, Cta, LINE, NAME } from './parts';
import { useScroll } from './useScroll';
import s from './tower.module.css';

export default function Tower() {
  const ref = useRef(null);
  useScroll(ref);
  return (
    <section ref={ref} className={s.stage}>
      <h1 className={s.name} aria-label={NAME}>
        {['Paul', 'Usoro', '& Co'].map((word, i) => (
          <span key={word} aria-hidden="true" style={{ '--i': i }}><b>{word}</b></span>
        ))}
      </h1>
      <div className={s.slab}>
        <Image src={BUILDING} alt="" fill priority sizes="(min-width: 900px) 44vw, 100vw" />
      </div>
      <div className={s.words}>
        <p>{LINE}</p>
        <Cta />
      </div>
    </section>
  );
}
