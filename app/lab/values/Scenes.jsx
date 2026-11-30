'use client';

import { useRef } from 'react';
import { TITLE, VALUES } from './content';
import { useProgress } from './useProgress';
import s from './scenes.module.css';

export default function Scenes() {
  const stage = useRef(null);
  useProgress(stage);
  return (
    <section ref={stage} className={s.stage}>
      <div className={s.pin}>
        <h2 className={s.title}>{TITLE}</h2>
        <ol className={s.scenes}>
          {VALUES.map((v, i) => (
            <li key={v.title} style={{ '--i': i }}>
              <h3>{v.title}</h3>
              <p>{v.description}</p>
            </li>
          ))}
        </ol>
        <div className={s.count} aria-hidden="true">
          {VALUES.map((v, i) => <span key={v.title} style={{ '--i': i }} />)}
        </div>
      </div>
    </section>
  );
}
