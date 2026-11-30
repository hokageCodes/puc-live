'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { BUILDING, Cta, LINE, NAME } from './parts';
import { useScroll } from './useScroll';
import s from './aperture.module.css';

export default function Aperture() {
  const ref = useRef(null);
  useScroll(ref);
  return (
    <section ref={ref} className={s.stage}>
      <div className={s.pin}>
        <div className={s.frame}>
          <Image src={BUILDING} alt="" fill priority sizes="100vw" />
        </div>
        <div className={s.words}>
          <h1>{NAME}</h1>
          <p>{LINE}</p>
          <Cta light />
        </div>
      </div>
    </section>
  );
}
