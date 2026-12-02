'use client';
import { useEffect, useState } from 'react';
import { BODY, TITLE } from './content';
import s from './letter.module.css';

export default function Letter() {
  const [n, setN] = useState(BODY.length);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setN(0);
    let i = 0;
    const t = setInterval(() => { i += 1; setN(i); if (i >= BODY.length) clearInterval(t); }, 32);
    return () => clearInterval(t);
  }, []);
  const done = n >= BODY.length;
  return (
    <section className={s.section}>
      <article className={s.paper}>
        <h1>{TITLE}</h1>
        <p aria-label={BODY}><span aria-hidden="true">{BODY.slice(0, n)}</span><b aria-hidden="true" data-done={done} /></p>
        <i className={s.seal} data-on={done} aria-hidden="true">PUC</i>
      </article>
    </section>
  );
}
