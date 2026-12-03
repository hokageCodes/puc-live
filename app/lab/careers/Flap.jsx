'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { BODY, LINK, TITLE } from './content';
import s from './flap.module.css';

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

function Tile({ target, delay, run }) {
  const [cur, setCur] = useState(' ');
  const [prev, setPrev] = useState(' ');
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setCur(target); setPrev(target); return; }
    const steps = Array.from({ length: 5 + Math.floor(Math.random() * 7) }, () => LETTERS[Math.floor(Math.random() * 26)]);
    steps.push(target);
    let i = 0;
    let shown = ' ';
    const timers = [];
    const go = () => {
      const next = steps[i++];
      setPrev(shown);
      setCur(next);
      setTick((n) => n + 1);
      shown = next;
      if (i < steps.length) timers.push(setTimeout(go, 85));
    };
    timers.push(setTimeout(go, delay));
    return () => timers.forEach(clearTimeout);
  }, [target, delay, run]);
  return (
    <span className={s.tile}>
      <span className={s.top}><b>{cur}</b></span>
      <span className={s.bot}><b>{tick ? prev : cur}</b></span>
      {tick > 0 && <span key={`t${tick}`} className={s.flapT}><b>{prev}</b></span>}
      {tick > 0 && <span key={`b${tick}`} className={s.flapB}><b>{cur}</b></span>}
    </span>
  );
}

// A departures board flips the title into place. Click it to see it again.
export default function Flap() {
  const [run, setRun] = useState(0);
  const words = TITLE.toUpperCase().split(' ');
  let n = 0;
  return (
    <section className={s.section}>
      <h1 className={s.sr}>{TITLE}</h1>
      <button type="button" className={s.board} onClick={() => setRun((r) => r + 1)} aria-label="Play the board again">
        {words.map((w) => (
          <span key={w} className={s.word}>
            {[...w].map((ch) => <Tile key={`${run}-${n}`} target={ch} delay={500 + 70 * n++} run={run} />)}
          </span>
        ))}
      </button>
      <div className={s.copy}>
        <p>{BODY}</p>
        <Link href={LINK.href}>{LINK.label} <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}
