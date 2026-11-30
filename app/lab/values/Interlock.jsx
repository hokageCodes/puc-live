'use client';

import { useRef, useState } from 'react';
import Icon from './Icon';
import { TITLE, VALUES } from './content';
import { useProgress } from './useProgress';
import s from './interlock.module.css';

export default function Interlock() {
  const stage = useRef(null);
  const [active, setActive] = useState(0);
  useProgress(stage, { mode: 'enter' });

  return (
    <section ref={stage} className={s.section}>
      <h2 className={s.title}>{TITLE}</h2>
      <ul className={s.chain}>
        {VALUES.map((v, i) => (
          <li key={v.title} style={{ '--i': i }}>
            <button
              type="button"
              aria-pressed={active === i}
              onClick={() => setActive(i)}
              onFocus={() => setActive(i)}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}
            >
              <svg className={s.ring} viewBox="0 0 100 100" aria-hidden="true">
                <circle cx="50" cy="50" r="49" pathLength="1" />
              </svg>
              <Icon index={i} className={s.art} />
              <span>{v.title}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className={s.description} key={active} aria-live="polite">{VALUES[active].description}</p>
    </section>
  );
}
