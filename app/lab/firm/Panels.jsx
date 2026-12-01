'use client';

import { useState } from 'react';
import Image from 'next/image';
import { OFFICES } from './content';
import { Details, Head } from './parts';
import c from './shared.module.css';
import s from './panels.module.css';

export default function Panels() {
  const [active, setActive] = useState(0);
  return (
    <section className={c.section}>
      <Head />
      <ul className={s.panels}>
        {OFFICES.map((o, i) => (
          <li key={o.city} data-on={active === i} onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}>
            <Image src={o.image} alt={`Location at ${o.name}`} fill sizes="(min-width: 900px) 60vw, 100vw" />
            <button type="button" aria-label={o.name} aria-expanded={active === i} onClick={() => setActive(i)} onFocus={() => setActive(i)} />
            <span className={s.city} aria-hidden="true">{o.city}</span>
            <div className={s.card}><Details office={o} photo={false} /></div>
          </li>
        ))}
      </ul>
    </section>
  );
}
