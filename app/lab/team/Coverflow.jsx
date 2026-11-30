'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { All, Head, Photo, href } from './parts';
import s from './coverflow.module.css';

export default function Coverflow({ people }) {
  const [active, setActive] = useState(0);
  const start = useRef(null);
  const swiped = useRef(false);
  const n = people.length;
  const turn = (by) => setActive((a) => (a + by + n) % n);
  const person = people[active];

  return (
    <section className={s.section}>
      <Head />
      <ul
        className={s.flow}
        onPointerDown={(e) => {
          start.current = e.clientX;
          swiped.current = false;
        }}
        onPointerUp={(e) => {
          const dx = e.clientX - start.current;
          if (Math.abs(dx) < 40) return;
          swiped.current = true;
          turn(dx < 0 ? 1 : -1);
        }}
        onClickCapture={(e) => swiped.current && e.preventDefault()}
      >
        {people.map((p, i) => {
          // Shortest way round, so cards sit on both sides of the one in front.
          let d = (i - active + n) % n;
          if (d > n / 2) d -= n;
          return (
            <li key={p.id} style={{ '--d': d, '--a': Math.abs(d), zIndex: n - Math.abs(d) }}>
              <Link href={href(p)} aria-label={`${p.name}, ${p.role}`} draggable={false} tabIndex={d === 0 ? 0 : -1} onClick={(e) => {
                if (d === 0 || swiped.current) return;
                e.preventDefault();
                setActive(i);
              }}>
                <Photo person={p} />
              </Link>
            </li>
          );
        })}
      </ul>
      <div className={s.caption} key={person.id} aria-live="polite">
        <p>{person.name}</p>
        <span>{person.role}</span>
      </div>
      <div className={s.arrows}>
        <button type="button" onClick={() => turn(-1)} aria-label="Previous">←</button>
        <button type="button" onClick={() => turn(1)} aria-label="Next">→</button>
      </div>
      <All />
    </section>
  );
}
