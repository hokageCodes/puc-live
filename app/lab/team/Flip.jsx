'use client';

import { useState } from 'react';
import Link from 'next/link';
import { All, Face, Head, href } from './parts';
import c from './cards.module.css';
import s from './flip.module.css';

export default function Flip({ people }) {
  const [turned, setTurned] = useState(null);
  return (
    <section className={c.section}>
      <Head />
      <ul className={c.grid}>
        {people.map((p) => (
          <li key={p.id} className={s.item} data-turned={turned === p.id}>
            <div className={s.flipper}>
              <div className={`${c.card} ${s.front}`}>
                <Face person={p} />
                {/* Touch and keyboard users turn the card here. */}
                <button type="button" className={s.turn} aria-label={p.name} aria-pressed={turned === p.id} onClick={() => setTurned(turned === p.id ? null : p.id)} />
              </div>
              <div className={`${c.card} ${s.back}`}>
                <p>{p.name}</p>
                <span>{p.role}</span>
                <Link href={href(p)}>See Profile</Link>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <All />
    </section>
  );
}
