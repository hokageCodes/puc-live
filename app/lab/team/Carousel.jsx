'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { All, Face, Head, href } from './parts';
import c from './cards.module.css';
import s from './carousel.module.css';

export default function Carousel({ people }) {
  // Counts turns without wrapping, so the ring always rotates the short way.
  const [turn, setTurn] = useState(0);
  const start = useRef(null);
  const swiped = useRef(false);
  const n = people.length;
  const active = ((turn % n) + n) % n;
  const select = (i) => {
    let d = (i - active + n) % n;
    if (d > n / 2) d -= n;
    setTurn(turn + d);
  };

  return (
    <section className={c.section}>
      <Head />
      <div
        className={s.scene}
        onPointerDown={(e) => {
          start.current = e.clientX;
          swiped.current = false;
        }}
        onPointerUp={(e) => {
          const dx = e.clientX - start.current;
          if (Math.abs(dx) < 40) return;
          swiped.current = true;
          setTurn((t) => t + (dx < 0 ? 1 : -1));
        }}
        onClickCapture={(e) => swiped.current && e.preventDefault()}
      >
        <ul className={s.ring} style={{ '--turn': turn, '--n': n }}>
          {people.map((p, i) => (
            <li key={p.id} style={{ '--i': i }} data-front={active === i}>
              <Link href={href(p)} className={`${c.card} ${s.card}`} draggable={false} onFocus={() => select(i)} onClick={(e) => {
                if (active === i || swiped.current) return;
                e.preventDefault();
                select(i);
              }}>
                <Face person={p} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className={s.arrows}>
        <button type="button" onClick={() => setTurn(turn - 1)} aria-label="Previous">←</button>
        <button type="button" onClick={() => setTurn(turn + 1)} aria-label="Next">→</button>
      </div>
      <All />
    </section>
  );
}
