'use client';

import { useCallback, useRef, useState } from 'react';
import { TITLE, VALUES } from './content';
import { useProgress } from './useProgress';
import s from './wheel.module.css';

export default function Wheel() {
  const stage = useRef(null);
  const [active, setActive] = useState(0);
  const track = useCallback((p) => setActive(Math.round(p * (VALUES.length - 1))), []);
  useProgress(stage, { query: '(min-width: 900px)', onChange: track });

  return (
    <section ref={stage} className={s.stage}>
      <div className={s.pin}>
        <h2 className={s.title}>{TITLE}</h2>
        <ul className={s.wheel}>
          {VALUES.map((v, i) => (
            <li key={v.title} style={{ '--i': i }} data-on={active === i}>
              <h3>{v.title}</h3>
              <p>{v.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
