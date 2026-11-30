'use client';

import { useRef, useState } from 'react';
import Icon from './Icon';
import { TITLE, VALUES } from './content';
import { useProgress } from './useProgress';
import s from './fan.module.css';

export default function Fan() {
  const stage = useRef(null);
  const [active, setActive] = useState(2);
  useProgress(stage, { mode: 'enter', query: '(min-width: 900px)' });

  return (
    <section ref={stage} className={s.section}>
      <h2 className={s.title}>{TITLE}</h2>
      <ul className={s.hand}>
        {VALUES.map((v, i) => (
          <li key={v.title} style={{ '--i': i }} data-on={active === i} onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}>
            <button type="button" aria-pressed={active === i} aria-label={v.title} onClick={() => setActive(i)} onFocus={() => setActive(i)} />
            <Icon index={i} className={s.art} />
            <h3>{v.title}</h3>
            <p>{v.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
