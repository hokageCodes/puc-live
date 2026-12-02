'use client';
import { useEffect, useRef } from 'react';
import { BODY, TITLE } from './content';
import s from './statement.module.css';

export default function Statement() {
  const ref = useRef(null);
  const words = BODY.split(' ');
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current; let f = 0;
    const write = () => { f = 0; const p = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.55))); el.style.setProperty('--p', p.toFixed(3)); };
    const q = () => { f ||= requestAnimationFrame(write); };
    el.toggleAttribute('data-live', true); write();
    window.addEventListener('scroll', q, { passive: true });
    return () => { cancelAnimationFrame(f); window.removeEventListener('scroll', q); };
  }, []);
  return (
    <section ref={ref} className={s.section}>
      <h1>{TITLE}</h1>
      <p style={{ '--n': words.length }}>{words.map((w, i) => <span key={i} style={{ '--i': i }}>{w} </span>)}</p>
    </section>
  );
}
