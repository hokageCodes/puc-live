'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { ART, BUILDING, LIBRARY, TITLE } from './content';
import { useProgress } from './useProgress';
import s from './tunnel.module.css';

// x and y are offsets from the centre; z0 is how far away each frame starts.
const FRAMES = [
  { src: BUILDING, x: '-24vw', y: '-6svh', z0: -700, w: 34, pos: '50% 30%' },
  { src: ART, x: '22vw', y: '8svh', z0: -1350, w: 30, pos: '50% 55%' },
  { src: LIBRARY, x: '-18vw', y: '12svh', z0: -2000, w: 32, pos: '50% 60%' },
  { src: BUILDING, x: '20vw', y: '-12svh', z0: -2650, w: 28, pos: '70% 70%' },
  { src: ART, x: '-2vw', y: '4svh', z0: -3300, w: 30, pos: '40% 30%' },
];

export default function Tunnel() {
  const ref = useRef(null);
  useProgress(ref, { mode: 'pin' });
  return (
    <section ref={ref} className={s.stage}>
      <div className={s.pin}>
        <div className={s.world} aria-hidden="true">
          {FRAMES.map((f, i) => (
            <span key={i} style={{ '--x': f.x, '--y': f.y, '--z0': f.z0, '--w': `${f.w}vw` }}>
              <Image src={f.src} alt="" fill priority={i < 2} sizes="34vw" style={{ objectPosition: f.pos }} />
            </span>
          ))}
        </div>
        <h1>{TITLE}</h1>
      </div>
    </section>
  );
}
