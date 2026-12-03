'use client';
import { useRef } from 'react';
import Link from 'next/link';
import { BODY, LINK, PHOTO, TITLE } from './content';
import { useProgress } from './useProgress';
import s from './flythrough.module.css';

// Scrolling flies the camera through the title, one word at a time, and out to the paragraph.
const RINGS = [300, 700, 1100, 1500, 1900, 2300];

export default function Flythrough() {
  const ref = useRef(null);
  useProgress(ref, { mode: 'pin' });
  const words = TITLE.split(' ');
  return (
    <section ref={ref} className={s.section}>
      <div className={s.stage}>
        <img src={PHOTO} alt="" className={s.photo} fetchPriority="high" />
        <div className={s.scene}>
          {RINGS.map((k) => <i key={k} className={s.ring} style={{ '--k': k }} aria-hidden="true" />)}
          <h1 className={s.title}>
            {words.map((w, i) => <span key={w} className={s.word} style={{ '--k': i * 800, '--x': ['-10vw', '12vw', '-4vw'][i] || 0, '--y': ['-9vh', '9vh', '0vh'][i] || 0 }}>{w}</span>)}
          </h1>
          <div className={s.end} style={{ '--k': 2600 }}>
            <p>{BODY}</p>
            <Link href={LINK.href}>{LINK.label} <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
