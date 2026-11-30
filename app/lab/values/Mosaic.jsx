'use client';

import { useRef } from 'react';
import Icon from './Icon';
import { TITLE, VALUES } from './content';
import { useProgress } from './useProgress';
import s from './mosaic.module.css';

function Tile({ value, index }) {
  const ref = useRef(null);
  useProgress(ref, { mode: 'enter' });
  return (
    <li ref={ref} className={s.tile}>
      <Icon index={index} className={s.art} />
      <div>
        <h3>{value.title}</h3>
        <p>{value.description}</p>
      </div>
    </li>
  );
}

export default function Mosaic() {
  return (
    <section className={s.section}>
      <h2 className={s.title}>{TITLE}</h2>
      <ul className={s.grid}>
        {VALUES.map((v, i) => <Tile key={v.title} value={v} index={i} />)}
      </ul>
    </section>
  );
}
