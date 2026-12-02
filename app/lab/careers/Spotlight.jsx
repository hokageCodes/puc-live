'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { BODY, LINK, PHOTO, TITLE } from './content';
import s from './spotlight.module.css';

// A circle of light follows the pointer across a dimmed photo; on touch it drifts by itself.
export default function Spotlight() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let hovering = false;
    let raf = 0;
    const t0 = performance.now();
    const drift = (now) => {
      if (!hovering) {
        const t = (now - t0) / 1000;
        el.style.setProperty('--x', `${55 + Math.sin(t * 0.5) * 30}%`);
        el.style.setProperty('--y', `${40 + Math.cos(t * 0.37) * 22}%`);
      }
      raf = requestAnimationFrame(drift);
    };
    raf = requestAnimationFrame(drift);
    const move = (e) => {
      if (e.pointerType !== 'mouse') return;
      hovering = true;
      const b = el.getBoundingClientRect();
      el.style.setProperty('--x', `${e.clientX - b.left}px`);
      el.style.setProperty('--y', `${e.clientY - b.top}px`);
    };
    const leave = () => { hovering = false; };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => { cancelAnimationFrame(raf); el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); };
  }, []);
  return (
    <section ref={ref} className={s.section}>
      <img src={PHOTO} alt="" className={s.dim} fetchPriority="high" />
      <img src={PHOTO} alt="" className={s.lit} />
      <div className={s.copy}>
        <h1>{TITLE}</h1>
        <p>{BODY}</p>
        <Link href={LINK.href}>{LINK.label} <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}
