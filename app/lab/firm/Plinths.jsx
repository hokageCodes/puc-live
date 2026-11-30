'use client';

import { useRef } from 'react';
import { HiOutlineEye, HiOutlineFlag } from 'react-icons/hi';
import { ITEMS } from './content';
import { Library } from './parts';
import { useProgress } from './useProgress';
import s from './plinths.module.css';

const ICONS = [HiOutlineEye, HiOutlineFlag];

export default function Plinths() {
  const ref = useRef(null);
  useProgress(ref, { mode: 'enter' });
  return (
    <section ref={ref} className={s.section}>
      <div className={s.band}><Library /></div>
      <ul>
        {ITEMS.map((x, i) => {
          const Icon = ICONS[i];
          return (
            <li key={x.title} style={{ '--i': i }}>
              <span><Icon aria-hidden="true" /></span>
              <h2>{x.title}</h2>
              <p>{x.text}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
