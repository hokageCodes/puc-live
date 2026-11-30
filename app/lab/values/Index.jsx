'use client';

import { useState } from 'react';
import { TITLE, VALUES } from './content';
import s from './index.module.css';

export default function Index() {
  const [active, setActive] = useState(0);
  return (
    <section className={s.section}>
      <h2 className={s.title}>{TITLE}</h2>
      <ul className={s.list}>
        {VALUES.map((v, i) => (
          <li key={v.title} data-on={active === i}>
            <h3>
              <button
                type="button"
                aria-expanded={active === i}
                onClick={() => setActive(i)}
                onFocus={() => setActive(i)}
                onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}
              >
                {v.title}
              </button>
            </h3>
            <div className={s.body}>
              <p>{v.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
