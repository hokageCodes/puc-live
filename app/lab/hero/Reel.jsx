'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { BUILDING, CITY, Cta, LIBRARY, LINE, NAME } from './parts';
import s from './reel.module.css';

const SHOTS = [BUILDING, LIBRARY, CITY];

export default function Reel() {
  const [shot, setShot] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setShot((x) => (x + 1) % SHOTS.length), 5500);
    return () => clearTimeout(timer);
  }, [shot, playing]);

  return (
    <section className={s.stage} data-playing={playing}>
      {SHOTS.map((src, i) => (
        <div key={src} className={s.shot} data-on={shot === i}>
          <Image src={src} alt="" fill priority={i === 0} sizes="100vw" />
        </div>
      ))}
      <div className={s.words}>
        <h1>{NAME}</h1>
        <p>{LINE}</p>
        <Cta light />
      </div>
      <div className={s.controls}>
        {SHOTS.map((src, i) => (
          <button key={src} type="button" className={s.bar} aria-label={`${i + 1} / ${SHOTS.length}`} aria-pressed={shot === i} onClick={() => setShot(i)}>
            <span key={`${shot}-${playing}`} />
          </button>
        ))}
        <button type="button" className={s.pause} onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause' : 'Play'}>
          {playing ? '❚❚' : '▶'}
        </button>
      </div>
    </section>
  );
}
