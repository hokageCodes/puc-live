'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AREAS } from './content';
import { All, Head, href } from './parts';
import s from './panels.module.css';

export default function Panels() {
  const [active, setActive] = useState(0);
  return (
    <section className={s.section}>
      <Head />
      <ul className={s.panels}>
        {AREAS.map((a, i) => (
          <li key={a.id} data-on={active === i} onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}>
            <Link href={href(a)} onFocus={() => setActive(i)}>
              <Image src={a.image} alt="" fill sizes="(min-width: 900px) 45vw, 100vw" />
              <span>{a.title}</span>
            </Link>
          </li>
        ))}
      </ul>
      <All />
    </section>
  );
}
