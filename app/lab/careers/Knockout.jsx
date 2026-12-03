'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { BODY, LINK, PHOTO, TITLE } from './content';
import { useProgress } from './useProgress';
import s from './knockout.module.css';

// The photo is only seen through the letters. Scrolling zooms into them until the photo fills the screen.
export default function Knockout() {
  const ref = useRef(null);
  const stage = useRef(null);
  const [d, setD] = useState({ w: 1440, h: 900 });
  useProgress(ref, { mode: 'pin' });
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setD({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(stage.current);
    return () => ro.disconnect();
  }, []);
  const narrow = d.w < 700;
  const lines = narrow ? ['Interested', 'in', 'Joining?'] : ['Interested in', 'Joining?'];
  const longest = narrow ? 9 : 13;
  const fs = Math.min((d.w * 0.92) / (longest * 0.5), (d.h * 0.62) / lines.length);
  const cy = d.h * 0.5;
  const big = 9000;
  return (
    <section ref={ref} className={s.section}>
      <div ref={stage} className={s.stage}>
        <img src={PHOTO} alt="" className={s.photo} fetchPriority="high" />
        <svg className={s.mask} width={d.w} height={d.h} viewBox={`0 0 ${d.w} ${d.h}`} aria-hidden="true">
          <defs>
            <mask id="knockout" maskUnits="userSpaceOnUse" x={-big} y={-big} width={big * 2 + d.w} height={big * 2 + d.h}>
              <rect x={-big} y={-big} width={big * 2 + d.w} height={big * 2 + d.h} fill="#fff" />
              <g fill="#000" stroke="#000" strokeWidth={fs * 0.06} strokeLinejoin="round" textAnchor="middle" style={{ fontFamily: 'Optima, Arial, sans-serif', fontSize: fs, fontWeight: 700 }}>
                {lines.map((l, i) => (
                  <text key={l} x={d.w / 2} y={cy + (i - (lines.length - 1) / 2) * fs * 1.02} dominantBaseline="central">{l}</text>
                ))}
              </g>
            </mask>
          </defs>
          <rect x={-big} y={-big} width={big * 2 + d.w} height={big * 2 + d.h} fill="#01553d" mask="url(#knockout)" />
        </svg>
        <div className={s.copy}>
          <h1>{TITLE}</h1>
          <p>{BODY}</p>
          <Link href={LINK.href}>{LINK.label} <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  );
}
