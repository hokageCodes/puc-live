'use client';

import { useRef } from 'react';
import Icon from './Icon';
import { TITLE, VALUES } from './content';
import { useProgress } from './useProgress';
import s from './drawn.module.css';

export default function Drawn() {
  const stage = useRef(null);
  useProgress(stage);
  return (
    <section ref={stage} className={s.stage}>
      <div className={s.pin}>
        <h2 className={s.title}>{TITLE}</h2>
        <ol className={s.list}>
          {VALUES.map((v, i) => (
            <li key={v.title} style={{ '--i': i }}>
              <Icon index={i} className={s.art} />
              <h3>{v.title}</h3>
              <p>{v.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
