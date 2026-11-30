'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AREAS } from './content';
import { All, Head, href } from './parts';
import s from './screen.module.css';

export default function Screen() {
  const [active, setActive] = useState(0);
  return (
    <section className={s.section}>
      <Head />
      <div className={s.screen}>
        {AREAS.map((a, i) => (
          <Link key={a.id} href={href(a)} className={s.slide} data-on={active === i} inert={active !== i}>
            <Image src={a.image} alt="" fill sizes="100vw" />
            <span>{a.title} <b aria-hidden="true">→</b></span>
          </Link>
        ))}
      </div>
      <div className={s.thumbs}>
        {AREAS.map((a, i) => (
          <button key={a.id} type="button" aria-pressed={active === i} onClick={() => setActive(i)} onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}>
            <span><Image src={a.image} alt="" fill sizes="180px" /></span>
            {a.title}
          </button>
        ))}
      </div>
      <All />
    </section>
  );
}
