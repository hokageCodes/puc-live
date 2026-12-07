'use client';
/* eslint-disable @next/next/no-img-element */

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { fetchLeaders } from './teamData';
import s from './TeamLineup.module.css';

// Where to centre a crop, keyed by the photo file so a replaced photo starts fresh.
const FOCUS = {
  // Landscape shot: the sitter is towards the right.
  xjjqbzupogv6t7geyi6i: '81% 50%',
};
const focusFor = (url) => FOCUS[url.split('/').pop().split('.')[0]];

export default function TeamLineup({ initialPeople }) {
  const [people, setPeople] = useState(initialPeople);

  // If the server could not reach the API, try again from the browser.
  useEffect(() => {
    if (initialPeople.length) return;
    fetchLeaders().then(setPeople);
  }, [initialPeople]);

  return (
    <section className={s.section} aria-labelledby="team-title">
      <h2 id="team-title" className={s.head}>LEADERSHIP &amp; EXECUTIVE TEAM</h2>
      <ul className={s.grid}>
        {people.map((p) => (
          <li key={p.id}>
            <Link href={`/people/${p.id}`} className={s.card}>
              <span className={s.photo}>
                {/* The original file, uncropped by any processing and never re-compressed. */}
                {p.photo && <img src={p.photo} alt="" loading="lazy" style={{ objectPosition: focusFor(p.photo) }} />}
              </span>
              <span className={s.tab}>
                <span className={s.name}>{p.name}</span>
                <span className={s.role}>{p.role}</span>
                <span className={s.view}>View full profile <span aria-hidden="true">↗</span></span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className={s.all}>
        <Link href="/people">See Full Team <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}
