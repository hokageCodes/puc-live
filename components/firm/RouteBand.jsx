'use client';

import { useEffect, useRef } from 'react';
import s from './RouteBand.module.css';

// Placed by real longitude and latitude, as percentages of the map.
const CITIES = [
  { name: 'Kaduna', x: 74, y: 14, at: 0 },
  { name: 'Lagos', x: 14, y: 68, at: 0.3 },
  { name: 'Abuja', x: 75, y: 37, at: 0.6 },
  { name: 'Uyo', x: 82, y: 87, at: 0.6 },
];
// Kaduna to Lagos, then Lagos out to Abuja and Uyo: the order in Our Journey.
const LEGS = [
  { from: 0, to: 1, at: 0.05 },
  { from: 1, to: 2, at: 0.38 },
  { from: 1, to: 3, at: 0.38 },
];

export default function RouteBand() {
  const ref = useRef(null);

  // Writes how far the band has risen into view as --p. data-live is only set when
  // motion is welcome, so otherwise the whole route is simply shown.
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
    <div ref={ref} className={s.band} role="img" aria-label="Map joining Kaduna, Lagos, Abuja and Uyo">
      <div className={s.dots} />
      <div className={s.plane}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          {LEGS.map((leg) => (
            <line
              key={leg.to}
              x1={CITIES[leg.from].x}
              y1={CITIES[leg.from].y}
              x2={CITIES[leg.to].x}
              y2={CITIES[leg.to].y}
              style={{ '--at': leg.at }}
            />
          ))}
        </svg>
        {CITIES.map((c) => (
          <span key={c.name} className={s.pin} style={{ left: `${c.x}%`, top: `${c.y}%`, '--at': c.at }}>
            <b>{c.name}</b>
          </span>
        ))}
      </div>
    </div>
  );
}
