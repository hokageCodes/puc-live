'use client';
import { useRef } from 'react';
import Link from 'next/link';
import { BODY, LINK, TITLE } from './content';
import { useProgress } from './useProgress';
import s from './readthrough.module.css';

// The paragraph is the hero: its words light up one by one as you scroll.
export default function Readthrough() {
  const ref = useRef(null);
  useProgress(ref, { mode: 'pin' });
  const words = BODY.split(' ');
  return (
    <section ref={ref} className={s.section} style={{ '--n': words.length }}>
      <div className={s.stage}>
        <h1>{TITLE}</h1>
        <p>{words.map((w, i) => <span key={i} style={{ '--i': i }}>{w} </span>)}</p>
        <Link href={LINK.href}>{LINK.label} <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}
