'use client';
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { fetchLeaders } from './teamData';
import s from './TeamLineup.module.css';

// Visual places in the wide line-up: the Senior Partner takes the middle.
const PLACE = [3, 2, 4, 1, 5];
// The pinned effect needs room; smaller or shorter screens get a plain grid.
const ROOMY = '(prefers-reduced-motion: no-preference) and (min-width: 900px) and (min-height: 600px)';
const HEADER = 73; // height of the solid navigation bar

export default function TeamLineup({ initialPeople }) {
  const [people, setPeople] = useState(initialPeople);
  const stage = useRef(null);

  // If the server could not reach the API, try again from the browser.
  useEffect(() => {
    if (initialPeople.length) return;
    fetchLeaders().then(setPeople);
  }, [initialPeople]);

  // Writes scroll progress (0 to 1) as --p without re-rendering. data-live is only
  // set when the effect applies, so everyone is visible in every other case.
  useEffect(() => {
    const el = stage.current;
    const roomy = window.matchMedia(ROOMY);
    let frame = 0;
    const write = () => {
      frame = 0;
      if (!roomy.matches) return;
      const box = el.getBoundingClientRect();
      const p = (HEADER - box.top) / (box.height - (window.innerHeight - HEADER));
      el.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(4));
    };
    const queue = () => {
      frame ||= requestAnimationFrame(write);
    };
    const toggle = () => {
      el.toggleAttribute('data-live', roomy.matches && people.length > 0);
      if (!roomy.matches) el.style.removeProperty('--p');
      write();
    };
    toggle();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    roomy.addEventListener('change', toggle);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      roomy.removeEventListener('change', toggle);
    };
  }, [people]);

  // Tabbing to someone scrolls to where the whole line-up is visible.
  const reveal = () => {
    if (!stage.current.hasAttribute('data-live')) return;
    // Next frame, so this wins over the browser's own scroll-to-focused-element.
    requestAnimationFrame(() => {
      const bottom = stage.current.getBoundingClientRect().bottom + window.scrollY;
      window.scrollTo({ top: bottom - window.innerHeight, behavior: 'instant' });
    });
  };

  return (
    <section className={s.section} aria-labelledby="team-title">
      <h2 id="team-title" className={s.head}>LEADERSHIP &amp; EXECUTIVE TEAM</h2>
      <div ref={stage} className={s.stage}>
        <ul className={s.line}>
          {people.map((p, i) => (
            <li key={p.id} style={{ '--place': PLACE[i] }}>
              <Link href={`/people/${p.id}`} onFocus={reveal}>
                <span className={s.frame}>
                  {p.photo && <img src={p.photo} alt="" loading="lazy" className={s.photo} />}
                </span>
                <span className={s.words}>
                  <span className={s.name}>{p.name}</span>
                  <span className={s.role}>{p.role}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className={s.all}>
        <Link href="/people">See Full Team <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}
