'use client';
import { useRef } from 'react';
import Link from 'next/link';
import { BODY, LINK, PHOTO, TITLE } from './content';
import { useProgress } from './useProgress';
import s from './ascent.module.css';

export default function Ascent() {
  const ref = useRef(null);
  useProgress(ref, { mode: 'pin' });
  return (
    <section ref={ref} className={s.section}>
      <div className={s.stage}>
        <img src={PHOTO} alt="" className={s.photo} fetchPriority="high" />
        <div className={s.copy}>
          <h1>{TITLE}</h1>
          <p>{BODY}</p>
          <Link href={LINK.href}>{LINK.label} <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  );
}
