'use client';
import { useState } from 'react';
import Image from 'next/image';
import { OFFICES, TITLE } from './offices';
import s from './ContactLocations.module.css';

// Three tall panels side by side. The one you choose opens wide to show its address and number.
export default function ContactLocations() {
  const [open, setOpen] = useState(0);
  return (
    <section className={s.section} id="locations">
      <h2 className={s.title}>{TITLE}</h2>
      <div className={s.row}>
        {OFFICES.map((o, n) => (
          <article key={o.id} className={s.panel} data-open={open === n}>
            <Image src={o.image} alt="" fill sizes="(min-width: 900px) 70vw, 100vw" className={s.img} />
            <button type="button" className={s.head} aria-expanded={open === n} onClick={() => setOpen(n)}>
              <span>{o.name}</span><i aria-hidden="true" />
            </button>
            <div className={s.info}>
              <address>{o.address}</address>
              <p>{o.phone}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
