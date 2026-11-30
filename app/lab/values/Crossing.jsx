'use client';

import { useRef } from 'react';
import { TITLE, VALUES } from './content';
import { useProgress } from './useProgress';
import s from './crossing.module.css';

function Row({ value, from }) {
  const ref = useRef(null);
  useProgress(ref, { mode: 'enter' });
  return (
    <li ref={ref} className={s.row} style={{ '--from': from }} data-side={from < 0 ? 'left' : 'right'}>
      <h3>{value.title}</h3>
      <p>{value.description}</p>
    </li>
  );
}

export default function Crossing() {
  return (
    <section className={s.section}>
      <h2 className={s.title}>{TITLE}</h2>
      <ul>
        {VALUES.map((v, i) => <Row key={v.title} value={v} from={i % 2 ? 1 : -1} />)}
      </ul>
    </section>
  );
}
