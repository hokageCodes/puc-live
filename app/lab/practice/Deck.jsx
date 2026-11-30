'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AREAS } from './content';
import { All, Head, href } from './parts';
import s from './deck.module.css';

export default function Deck() {
  const [top, setTop] = useState(0);
  const start = useRef(null);
  const swiped = useRef(false);
  const n = AREAS.length;
  const turn = (by) => setTop((t) => (t + by + n) % n);

  return (
    <section className={s.section}>
      <Head />
      <div className={s.layout}>
        <ul
          className={s.deck}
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
          // A swipe must not also follow the card's link.
          onClickCapture={(e) => swiped.current && e.preventDefault()}
        >
          {AREAS.map((a, i) => {
            const depth = (i - top + n) % n;
            return (
              <li key={a.id} style={{ '--d': depth, zIndex: n - depth }} inert={depth !== 0}>
                <Link href={href(a)} draggable={false}>
                  <Image src={a.image} alt="" fill sizes="(min-width: 900px) 520px, 85vw" draggable={false} />
                  <span>{a.title} <b aria-hidden="true">→</b></span>
                </Link>
              </li>
            );
          })}
        </ul>
        <div className={s.side}>
          <ol>
            {AREAS.map((a, i) => (
              <li key={a.id}>
                <button type="button" aria-pressed={top === i} onClick={() => setTop(i)}>{a.title}</button>
              </li>
            ))}
          </ol>
          <div className={s.arrows}>
            <button type="button" onClick={() => turn(-1)} aria-label="Previous">←</button>
            <button type="button" onClick={() => turn(1)} aria-label="Next">→</button>
          </div>
        </div>
      </div>
      <All />
    </section>
  );
}
