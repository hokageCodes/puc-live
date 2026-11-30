'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AREAS } from './content';
import { All, Head, href } from './parts';
import s from './showcase.module.css';

export default function Showcase() {
  const [active, setActive] = useState(0);
  return (
    <section className={s.section}>
      <Head />
      <div className={s.layout}>
        <ul className={s.list}>
          {AREAS.map((a, i) => (
            <li key={a.id} data-on={active === i}>
              <Link href={href(a)} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
                <span className={s.thumb}><Image src={a.image} alt="" fill sizes="(min-width: 900px) 1px, 100vw" /></span>
                {a.title}
              </Link>
            </li>
          ))}
        </ul>
        <div className={s.stage} aria-hidden="true">
          {AREAS.map((a, i) => (
            <div key={a.id} data-on={active === i}>
              <Image src={a.image} alt="" fill sizes="(min-width: 900px) 50vw, 1px" />
            </div>
          ))}
        </div>
      </div>
      <All />
    </section>
  );
}
