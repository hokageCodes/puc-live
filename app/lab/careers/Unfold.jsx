'use client';
import { useRef } from 'react';
import Link from 'next/link';
import { BODY, LINK, PHOTO, TITLE } from './content';
import { useProgress } from './useProgress';
import s from './unfold.module.css';

const N = 6;

// Each fold hangs from the edge of the one before it, like a sheet of folded paper.
function Fold({ i }) {
  return (
    <div className={s.fold} data-odd={i % 2 === 1}>
      <span className={s.face}>
        <img src={PHOTO} alt="" className={s.slice} style={{ marginLeft: `${-i * 100}%` }} fetchPriority={i === 0 ? 'high' : undefined} />
      </span>
      {i < N - 1 && <Fold i={i + 1} />}
    </div>
  );
}

export default function Unfold() {
  const ref = useRef(null);
  useProgress(ref, { mode: 'pin', query: '(min-width: 900px)' });
  return (
    <section ref={ref} className={s.section}>
      <div className={s.stage}>
        <div className={s.sheet}><Fold i={0} /></div>
        <div className={s.copy}>
          <h1>{TITLE}</h1>
          <p>{BODY}</p>
          <Link href={LINK.href}>{LINK.label} <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  );
}
