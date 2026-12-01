'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import s from './VisionMission.module.css';

const ITEMS = [
  { title: 'Our Vision', text: 'Our vision is to be the foremost legal firm in Africa.' },
  { title: 'Our Mission', text: 'To contribute to societal growth through unparalleled legal services.' },
];

// Words darken one after another as the statement rises into view.
function Statement({ title, text }) {
  const ref = useRef(null);
  const words = text.split(' ');

  useEffect(() => {
    const el = ref.current;
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    let frame = 0;
    const write = () => {
      frame = 0;
      if (!motion.matches) {
        el.style.removeProperty('--p');
        return;
      }
      const vh = window.innerHeight;
      const p = (vh * 0.9 - el.getBoundingClientRect().top) / (vh * 0.65);
      el.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(4));
    };
    const queue = () => {
      frame ||= requestAnimationFrame(write);
    };
    write();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    motion.addEventListener('change', write);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      motion.removeEventListener('change', write);
    };
  }, []);

  return (
    <div ref={ref} className={s.block}>
      <h2>{title}</h2>
      <p style={{ '--n': words.length }}>
        {words.map((w, i) => (
          <span key={i} style={{ '--i': i }}>{w} </span>
        ))}
      </p>
    </div>
  );
}

export default function VisionMission() {
  return (
    <div className={s.section}>
      <Statement {...ITEMS[0]} />
      <div className={s.strip}>
        <Image src="/assets/img/firm.webp" alt="Law reports in the firm's library" fill sizes="100vw" />
      </div>
      <Statement {...ITEMS[1]} />
    </div>
  );
}
