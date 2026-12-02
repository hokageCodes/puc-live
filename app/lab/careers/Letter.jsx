'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { BODY, LINK, TITLE } from './content';
import s from './letter.module.css';

// The paragraph is written out as if by hand; the full text is always in the page for readers.
export default function Letter() {
  const [n, setN] = useState(BODY.length);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setN(0);
    let i = 0;
    const t = setTimeout(function tick() {
      i += 2;
      setN(i);
      if (i < BODY.length) setTimeout(tick, 22);
    }, 700);
    return () => clearTimeout(t);
  }, []);
  const done = n >= BODY.length;
  return (
    <section className={s.section}>
      <article className={s.paper}>
        <h1>{TITLE}</h1>
        <p className={s.sr}>{BODY}</p>
        <p aria-hidden="true" className={s.typed}>{BODY.slice(0, n)}<span className={s.caret} data-done={done} /></p>
        <Link href={LINK.href} className={s.link} data-done={done}>{LINK.label} <span aria-hidden="true">→</span></Link>
      </article>
    </section>
  );
}
