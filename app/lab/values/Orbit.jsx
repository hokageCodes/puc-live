'use client';

import { useState } from 'react';
import Icon from './Icon';
import { TITLE, VALUES } from './content';
import s from './orbit.module.css';

export default function Orbit() {
  // Counts steps without wrapping, so the ring always turns the short way.
  const [turn, setTurn] = useState(0);
  const n = VALUES.length;
  const active = ((turn % n) + n) % n;
  const select = (i) => {
    let delta = (i - active + n) % n;
    if (delta > n / 2) delta -= n;
    setTurn(turn + delta);
  };

  return (
    <section className={s.section}>
      <h2 className={s.title}>{TITLE}</h2>
      <div className={s.orbit} style={{ '--turn': turn }}>
        {VALUES.map((v, i) => (
          <button key={v.title} type="button" style={{ '--i': i }} aria-label={v.title} aria-pressed={active === i} onClick={() => select(i)}>
            <span><Icon index={i} className={s.small} /></span>
          </button>
        ))}
        <div className={s.centre} key={active}>
          <Icon index={active} className={s.big} />
          <h3>{VALUES[active].title}</h3>
        </div>
      </div>
      <p className={s.description} key={`d${active}`} aria-live="polite">{VALUES[active].description}</p>
    </section>
  );
}
