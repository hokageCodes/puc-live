'use client';

import { useState } from 'react';
import Link from 'next/link';
import { All, Head, Photo, href } from './parts';
import s from './portraits.module.css';

export default function Portraits({ people }) {
  const [active, setActive] = useState(0);
  return (
    <section className={s.section}>
      <Head />
      <ul className={s.strips}>
        {people.map((p, i) => (
          <li key={p.id} data-on={active === i} onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}>
            <Link href={href(p)} onFocus={() => setActive(i)}>
              <Photo person={p} />
              <span className={s.caption}>
                <span className={s.name}>{p.name}</span>
                <span className={s.role}>{p.role}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <All />
    </section>
  );
}
