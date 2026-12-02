'use client';
import { useState } from 'react';
import Image from 'next/image';
import { AREAS } from './content';
import s from './index.module.css';

export default function Index() {
  const [open, setOpen] = useState(0);
  return (
    <section className={s.section}>
      <ol>
        {AREAS.map((a, i) => (
          <li key={a.id} id={a.id} data-open={open === i}>
            <h2><button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}><small>{a.n}</small><span>{a.title}</span><i aria-hidden="true" /></button></h2>
            <div className={s.body}><div>
              <span className={s.photo}><Image src={a.image} alt={a.title} fill sizes="(min-width: 900px) 360px, 90vw" /></span>
              <p>{a.text}</p>
            </div></div>
          </li>
        ))}
      </ol>
    </section>
  );
}
