'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import s from './Tagline.module.css';

const PANELS = [0, 1, 2];

export default function Tagline() {
  const ref = useRef(null);

  // Writes how far the section has risen into view as --p. data-live is only set
  // when motion is welcome, so otherwise the panels simply sit in place.
  useEffect(() => {
    const el = ref.current;
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    let frame = 0;
    const write = () => {
      frame = 0;
      if (!motion.matches) return;
      const vh = window.innerHeight;
      const p = (vh - el.getBoundingClientRect().top) / (vh * 0.7);
      el.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(4));
    };
    const queue = () => {
      frame ||= requestAnimationFrame(write);
    };
    const toggle = () => {
      el.toggleAttribute('data-live', motion.matches);
      write();
    };
    toggle();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    motion.addEventListener('change', toggle);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      motion.removeEventListener('change', toggle);
    };
  }, []);

  return (
    <div ref={ref} className={s.section}>
      <h2>A law firm built on trust, expertise, and results.</h2>
      {/* One painting, seen as three panels. */}
      <div className={s.panels} role="img" aria-label="Painting of four hands in different colours reaching towards one another">
        {PANELS.map((i) => (
          <div key={i} style={{ '--i': i }}>
            <b>
              <Image src="/assets/img/Contact3.webp" alt="" fill sizes="100vw" />
            </b>
          </div>
        ))}
      </div>
    </div>
  );
}
