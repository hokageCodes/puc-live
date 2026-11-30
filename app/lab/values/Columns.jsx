'use client';

import { useState } from 'react';
import Icon from './Icon';
import { TITLE, VALUES } from './content';
import s from './columns.module.css';

export default function Columns() {
  const [active, setActive] = useState(0);
  return (
    <section className={s.section}>
      <h2 className={s.title}>{TITLE}</h2>
      <ul className={s.columns}>
        {VALUES.map((v, i) => (
          <li key={v.title} data-on={active === i} onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}>
            <h3>
              <button type="button" aria-expanded={active === i} onClick={() => setActive(i)} onFocus={() => setActive(i)}>
                <Icon index={i} className={s.art} />
                <span>{v.title}</span>
              </button>
            </h3>
            <div className={s.body}><p>{v.description}</p></div>
          </li>
        ))}
      </ul>
    </section>
  );
}
