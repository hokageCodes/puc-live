'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import s from './OurPracticeAreas.module.css';

const AREAS = [
  { id: 'adr-and-advocacy', title: 'ADR & Advocacy', image: '/assets/img/adr.webp' },
  { id: 'transportation-law', title: 'Transport Law', image: '/assets/img/road.webp' },
  { id: 'banking-and-finance', title: 'Banking and Finance', image: '/assets/img/banking.webp' },
  { id: 'capital-market', title: 'Capital Markets', image: '/assets/img/expertise/Capital.webp' },
  { id: 'communication-law', title: 'Communications Law', image: '/assets/img/expertise/Communications.webp' },
  { id: 'energy-environment', title: 'Energy and Environmental Law', image: '/assets/img/expertise/energy.webp' },
];

const href = (area) => `/expertise#${area.id}`;

export default function PracticeAreasSection() {
  const [top, setTop] = useState(0);
  const start = useRef(null);
  const swiped = useRef(false);
  const n = AREAS.length;
  const turn = (by) => setTop((t) => (t + by + n) % n);

  return (
    <section className={s.section} aria-labelledby="practice-title">
      <div className={s.head}>
        <h2 id="practice-title">OUR PRACTICE AREAS</h2>
        <p>Pioneering legal excellence through innovation, integrity, and unwavering commitment to justice.</p>
      </div>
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
      {/* Without JavaScript the deck cannot turn, so offer every area as a plain link. */}
      <noscript>
        <ul className={s.plain}>
          {AREAS.map((a) => <li key={a.id}><a href={href(a)}>{a.title}</a></li>)}
        </ul>
      </noscript>
      <div className={s.all}>
        <Link href="/expertise">See All Practice Areas <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}
