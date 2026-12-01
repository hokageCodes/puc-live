'use client';

import { useEffect, useRef, useState } from 'react';
import s from './flap.module.css';

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// One tile: it flips through random letters, then settles on its own.
function Tile({ ch, delay }) {
  const [shown, setShown] = useState(ch);
  const [flip, setFlip] = useState(0);
  const timer = useRef(null);

  const run = () => {
    if (reduced()) return;
    clearInterval(timer.current);
    let step = 0;
    const steps = 6 + (delay % 5);
    timer.current = setInterval(() => {
      step += 1;
      const done = step >= steps;
      setShown(done ? ch : LETTERS[Math.floor(Math.random() * 26)]);
      setFlip((f) => f + 1);
      if (done) clearInterval(timer.current);
    }, 85);
  };

  useEffect(() => {
    const start = setTimeout(run, 350 + delay * 70);
    return () => {
      clearTimeout(start);
      clearInterval(timer.current);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <span className={s.tile} onPointerEnter={run}>
      <b key={flip}>{shown}</b>
    </span>
  );
}

export default function Flap() {
  let n = 0;
  return (
    <section className={s.section}>
      <h1 aria-label="OUR EXPERTISE" className={s.board}>
        {['OUR', 'EXPERTISE'].map((word) => (
          <span key={word} className={s.row} aria-hidden="true">
            {[...word].map((ch, i) => <Tile key={i} ch={ch} delay={n++} />)}
          </span>
        ))}
      </h1>
    </section>
  );
}
