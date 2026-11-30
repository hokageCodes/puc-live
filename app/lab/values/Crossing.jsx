'use client';

import { useRef } from 'react';
import Icon from './Icon';
import { TITLE, VALUES } from './content';
import { useProgress } from './useProgress';
import s from './crossing.module.css';

function Row({ value, from, index }) {
  const ref = useRef(null);
  useProgress(ref, { mode: 'enter' });
  return (
    <li ref={ref} className={s.row} style={{ '--from': from }} data-side={from < 0 ? 'left' : 'right'}>
      <div className={s.words}>
        <h3>{value.title}</h3>
        <p>{value.description}</p>
      </div>
      <Icon index={index} className={s.art} />
    </li>
  );
}

export default function Crossing() {
  return (
    <section className={s.section}>
      <h2 className={s.title}>{TITLE}</h2>
      <ul>
        {VALUES.map((v, i) => <Row key={v.title} index={i} value={v} from={i % 2 ? 1 : -1} />)}
      </ul>
    </section>
  );
}
