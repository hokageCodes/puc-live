'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { BUILDING, TITLE } from './content';
import s from './lens.module.css';

function Scene({ priority, label }) {
  return (
    <>
      <Image src={BUILDING} alt="" fill priority={priority} sizes="100vw" />
      {label ? <h1>{TITLE}</h1> : <p aria-hidden="true">{TITLE}</p>}
    </>
  );
}

export default function Lens() {
  const root = useRef(null);

  // The lens follows the pointer; when nothing is touching it, it drifts by itself.
  useEffect(() => {
    const el = root.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.setAttribute('data-armed', '');
    let tx = 0.5, ty = 0.5, x = 0.5, y = 0.5, last = 0, frame = 0;
    const onMove = (e) => {
      const b = el.getBoundingClientRect();
      tx = (e.clientX - b.left) / b.width;
      ty = (e.clientY - b.top) / b.height;
      last = performance.now();
    };
    const tick = (now) => {
      if (now - last > 2500) {
        tx = 0.5 + Math.cos(now / 2300) * 0.3;
        ty = 0.5 + Math.sin(now / 1700) * 0.18;
      }
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      el.style.setProperty('--lx', `${(x * 100).toFixed(2)}%`);
      el.style.setProperty('--ly', `${(y * 100).toFixed(2)}%`);
      frame = requestAnimationFrame(tick);
    };
    el.addEventListener('pointermove', onMove);
    frame = requestAnimationFrame(tick);
    return () => {
      el.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={root} className={s.section}>
      {/* An out-of-focus copy underneath; a sharp copy shows only through the lens. */}
      <div className={s.soft} aria-hidden="true"><Scene /></div>
      <div className={s.sharp}><Scene priority label /></div>
      <span className={s.ring} aria-hidden="true" />
    </section>
  );
}
