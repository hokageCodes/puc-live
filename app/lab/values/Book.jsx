'use client';

import { useState } from 'react';
import { VALUES } from './content';
import { Head, Icon } from './parts';
import c from './cards.module.css';
import s from './book.module.css';

export default function Book() {
  const [open, setOpen] = useState(null);
  return (
    <section className={c.section}>
      <Head />
      <ul className={c.grid}>
        {VALUES.map((v, i) => (
          <li key={v.title} className={s.book} data-open={open === i}>
            <div className={s.page}>
              <p>{v.description}</p>
            </div>
            <div className={s.cover}>
              <Icon index={i} />
              <h3>{v.title}</h3>
            </div>
            <button type="button" aria-label={v.title} aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)} />
          </li>
        ))}
      </ul>
    </section>
  );
}
