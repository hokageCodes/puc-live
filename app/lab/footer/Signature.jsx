'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { NAME, PAGES, RESOURCES } from './content';
import { Legal, Social } from './parts';
import s from './signature.module.css';

export default function Signature() {
  const ref = useRef(null);
  // A footer sits too low to be scroll-linked, so the letters rise once it is seen.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current;
    el.setAttribute('data-armed', '');
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.setAttribute('data-in', '');
      observer.disconnect();
    }, { threshold: 0.6 });
    observer.observe(el.querySelector('p[aria-label]'));
    return () => observer.disconnect();
  }, []);
  return (
    <footer ref={ref} className={s.footer}>
      <div className={s.top}>
        <nav aria-label="Footer">
          <ul>
            {PAGES.map((p) => <li key={p.href}><Link href={p.href}>{p.label}</Link></li>)}
            <li><Link href={RESOURCES[1].href}>{RESOURCES[1].label}</Link></li>
          </ul>
        </nav>
        <Social />
      </div>
      <p className={s.word} aria-label={NAME}>
        {[...NAME].map((ch, i) => (
          <span key={i} aria-hidden="true" style={{ '--i': i }}>{ch === ' ' ? '\u00a0' : ch}</span>
        ))}
      </p>
      <Legal className={s.legal} />
    </footer>
  );
}
