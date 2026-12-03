'use client';
import { useState } from 'react';
import { EXPERIENCED, FRESH, INTERN_NAME, Internship } from './roles';
import s from './flip.module.css';

function Card({ name, children }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <article className={s.card} data-flipped={flipped}>
      <div className={s.inner}>
        <div className={s.front} inert={flipped} onClick={() => setFlipped(true)}>
          <h2>{name}</h2>
          <button type="button" className={s.turn} onClick={() => setFlipped(true)} aria-label={`Show the ${name} requirements`}>
            <span aria-hidden="true">↻</span>
          </button>
        </div>
        <div className={s.back} inert={!flipped}>
          <h2>{name}</h2>
          {children}
          <button type="button" className={s.turnBack} onClick={() => setFlipped(false)} aria-label={`Turn the ${name} card back`}>
            <span aria-hidden="true">↺</span>
          </button>
        </div>
      </div>
    </article>
  );
}

// Raised cards that turn over: the role on the front, its requirements on the back.
export default function Flip() {
  return (
    <section className={s.section}>
      <div className={s.grid}>
        <Card name={FRESH.name}><ul>{FRESH.items.map((t) => <li key={t}>{t}</li>)}</ul></Card>
        <Card name={EXPERIENCED.name}><ul>{EXPERIENCED.items.map((t) => <li key={t}>{t}</li>)}</ul></Card>
        <Card name={INTERN_NAME}><div className={s.text}><Internship mail={s.mail} /></div></Card>
      </div>
    </section>
  );
}
