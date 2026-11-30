'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { All, Head, Photo, href } from './parts';
import { useProgress } from './useProgress';
import s from './assemble.module.css';

// Visual places in the wide line-up: the Senior Partner takes the middle.
const PLACE = [3, 2, 4, 1, 5];

export default function Assemble({ people }) {
  const stage = useRef(null);
  useProgress(stage, { query: '(min-width: 900px) and (min-height: 600px)' });
  return (
    <section className={s.section}>
      <Head />
      <div ref={stage} className={s.stage}>
        <ul className={s.line}>
          {people.map((p, i) => (
            <li key={p.id} style={{ '--place': PLACE[i] }}>
              <Link href={href(p)}>
                <span className={s.frame}><Photo person={p} /></span>
                <span className={s.words}>
                  <span className={s.name}>{p.name}</span>
                  <span className={s.role}>{p.role}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <All />
    </section>
  );
}
