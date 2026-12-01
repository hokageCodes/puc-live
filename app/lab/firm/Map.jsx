'use client';

import { useEffect, useRef } from 'react';
import { OUTLINE, OUTLINE_2, RIVERS, VIEWBOX } from './content';
import s from './map.module.css';

// A sketched map that draws itself once seen. Children are positioned over it.
export default function Map({ className = '', children }) {
  const ref = useRef(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current;
    el.setAttribute('data-armed', '');
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.setAttribute('data-drawn', '');
      observer.disconnect();
    }, { threshold: 0.25 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`${s.map} ${className}`}>
      <svg viewBox={VIEWBOX} aria-hidden="true">
        <defs>
          <pattern id="hatch" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
            <line x1="0" y1="0" x2="0" y2="12" className={s.hatch} />
          </pattern>
        </defs>
        <path d={OUTLINE} className={s.land} />
        <path d={OUTLINE} fill="url(#hatch)" />
        {RIVERS.map((d) => <path key={d.slice(0, 12)} d={d} className={s.river} />)}
        <path d={OUTLINE} className={s.line} pathLength="1" />
        <path d={OUTLINE_2} className={s.second} pathLength="1" />
      </svg>
      {children}
    </div>
  );
}

export const at = (office) => ({ left: `${office.x}%`, top: `${office.y}%` });
