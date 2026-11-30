'use client';

import { useState } from 'react';
import Link from 'next/link';
import { All, Head, Photo, href } from './parts';
import s from './rollcall.module.css';

export default function RollCall({ people }) {
  const [active, setActive] = useState(0);
  return (
    <section className={s.section}>
      <Head />
      <div className={s.layout}>
        <ul className={s.list}>
          {people.map((p, i) => (
            <li key={p.id} data-on={active === i}>
              <Link href={href(p)} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
                <span className={s.thumb}><Photo person={p} /></span>
                <span>
                  <span className={s.name}>{p.name}</span>
                  <span className={s.role}>{p.role}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className={s.stage} aria-hidden="true">
          {people.map((p, i) => (
            <div key={p.id} data-on={active === i}><Photo person={p} /></div>
          ))}
        </div>
      </div>
      <All />
    </section>
  );
}
