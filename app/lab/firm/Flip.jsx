'use client';

import { useState } from 'react';
import Image from 'next/image';
import { OFFICES } from './content';
import { Details, Head } from './parts';
import c from './shared.module.css';
import s from './flip.module.css';

export default function Flip() {
  const [turned, setTurned] = useState(null);
  return (
    <section className={c.section}>
      <Head />
      <ul className={s.row}>
        {OFFICES.map((o, i) => (
          <li key={o.city} data-turned={turned === i}>
            <div className={s.flipper}>
              <div className={s.front}>
                <Image src={o.image} alt={`Location at ${o.name}`} fill sizes="(min-width: 900px) 360px, 90vw" />
                <span>{o.city}</span>
              </div>
              <div className={s.back}><Details office={o} photo={false} /></div>
            </div>
            <button type="button" aria-label={o.name} aria-pressed={turned === i} onClick={() => setTurned(turned === i ? null : i)} />
          </li>
        ))}
      </ul>
    </section>
  );
}
