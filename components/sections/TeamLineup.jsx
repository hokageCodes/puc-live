'use client';
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { fetchLeaders } from './teamData';
import s from './TeamLineup.module.css';

export default function TeamLineup({ initialPeople }) {
  const [people, setPeople] = useState(initialPeople);
  // Counts turns without wrapping, so the ring always rotates the short way.
  const [turn, setTurn] = useState(0);
  const start = useRef(null);
  const swiped = useRef(false);
  const n = people.length || 1;
  const active = ((turn % n) + n) % n;

  // If the server could not reach the API, try again from the browser.
  useEffect(() => {
    if (initialPeople.length) return;
    fetchLeaders().then(setPeople);
  }, [initialPeople]);

  const select = (i) => {
    let d = (i - active + n) % n;
    if (d > n / 2) d -= n;
    setTurn(turn + d);
  };

  return (
    <section className={s.section} aria-labelledby="team-title">
      <h2 id="team-title" className={s.head}>LEADERSHIP &amp; EXECUTIVE TEAM</h2>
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
        // A swipe must not also follow the card's link.
        onClickCapture={(e) => swiped.current && e.preventDefault()}
      >
        <ul className={s.ring} style={{ '--turn': turn, '--n': n }}>
          {people.map((p, i) => (
            <li key={p.id} style={{ '--i': i }} data-front={active === i}>
              <Link
                href={`/people/${p.id}`}
                className={s.card}
                draggable={false}
                onFocus={(e) => e.currentTarget.matches(':focus-visible') && select(i)}
                onClick={(e) => {
                  // A side card turns to the front first; the front card opens the profile.
                  if (active === i || swiped.current) return;
                  e.preventDefault();
                  select(i);
                }}
              >
                <span className={s.portrait}>
                  {p.photo && <img src={p.photo} alt="" loading="lazy" draggable={false} className={s.photo} />}
                </span>
                <span className={s.plate}>
                  <span className={s.name}>{p.name}</span>
                  <span className={s.role}>{p.role}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className={s.arrows}>
        <button type="button" onClick={() => setTurn(turn - 1)} aria-label="Previous">←</button>
        <button type="button" onClick={() => setTurn(turn + 1)} aria-label="Next">→</button>
      </div>
      <div className={s.all}>
        <Link href="/people">See Full Team <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}
