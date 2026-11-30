'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Assemble from './Assemble';
import Introductions from './Introductions';
import Coverflow from './Coverflow';
import Follow from './Follow';
import Blinds from './Blinds';
import s from './lab.module.css';

const CONCEPTS = [
  { name: 'Assemble', Component: Assemble },
  { name: 'Introductions', Component: Introductions },
  { name: 'Coverflow', Component: Coverflow },
  { name: 'Follow', Component: Follow },
  { name: 'Blinds', Component: Blinds },
];
const PICK_KEY = 'puc-team-pick-round2';

export default function Switcher({ people }) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const section = useRef(null);
  const total = CONCEPTS.length;

  const choose = useCallback((i) => {
    setIndex(i);
    window.history.replaceState(null, '', `?c=${i + 1}`);
    // Start just above the section, so its entrance can be seen.
    requestAnimationFrame(() => {
      const top = section.current.offsetTop - window.innerHeight * 0.6;
      window.scrollTo({ top, behavior: 'instant' });
    });
  }, []);
  const step = useCallback((by) => choose((index + by + total) % total), [choose, index, total]);

  const pick = () => {
    const next = picked === index ? null : index;
    setPicked(next);
    if (next === null) window.localStorage.removeItem(PICK_KEY);
    else window.localStorage.setItem(PICK_KEY, String(next + 1));
  };

  useEffect(() => {
    const n = Number(new URLSearchParams(window.location.search).get('c'));
    if (n >= 1 && n <= total) setIndex(n - 1);
    const saved = Number(window.localStorage.getItem(PICK_KEY));
    if (saved >= 1 && saved <= total) setPicked(saved - 1);
  }, [total]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || document.querySelector('dialog[open]')) return;
      if (e.key === 'ArrowLeft') return step(-1);
      if (e.key === 'ArrowRight') return step(1);
      const k = Number(e.key);
      if (k >= 1 && k <= total) choose(k - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [choose, step, total]);

  const { name, Component } = CONCEPTS[index];

  return (
    <main className={s.page}>
      {/* Stand-ins for the sections before and after, to judge the transitions. */}
      <div className={s.before}>
        <p>Our Practice Areas (stand-in). Scroll down.</p>
      </div>
      <div ref={section}>
        <Component key={name} people={people} />
      </div>
      <div className={s.after}>
        <p>Footer follows</p>
      </div>

      <div className={s.switcher} role="group" aria-label="Compare concepts">
        <button type="button" className={s.arrow} onClick={() => step(-1)} aria-label="Previous concept">←</button>
        <div className={s.label} aria-live="polite">
          <strong>{index + 1}/{total} {name}</strong>
          <small>{picked === null ? 'No pick yet' : `Your pick: ${picked + 1} ${CONCEPTS[picked].name}`}</small>
        </div>
        <button type="button" className={s.arrow} onClick={() => step(1)} aria-label="Next concept">→</button>
        <button type="button" className={s.pick} aria-pressed={picked === index} onClick={pick}>
          {picked === index ? '✓ Selected' : 'Select'}
        </button>
      </div>
    </main>
  );
}
