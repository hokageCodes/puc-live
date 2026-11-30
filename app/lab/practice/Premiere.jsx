'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AREAS } from './content';
import { All, Head, href } from './parts';
import { useProgress } from './useProgress';
import s from './premiere.module.css';

export default function Premiere() {
  const stage = useRef(null);
  useProgress(stage);

  // A focused link scrolls to the moment its scene is on screen.
  const show = (i) => () => {
    const el = stage.current;
    if (!el.hasAttribute('data-live')) return;
    requestAnimationFrame(() => {
      const box = el.getBoundingClientRect();
      const travel = box.height - (window.innerHeight - 73);
      window.scrollTo({ top: box.top + window.scrollY - 73 + (travel * (i + 0.5)) / AREAS.length, behavior: 'instant' });
    });
  };

  return (
    <section className={s.section}>
      <Head />
      <div ref={stage} className={s.stage}>
        <ul className={s.pin}>
          {AREAS.map((a, i) => (
            <li key={a.id} style={{ '--i': i }}>
              <Link href={href(a)} onFocus={show(i)}>
                <Image src={a.image} alt="" fill sizes="100vw" />
                <span>{a.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <All />
    </section>
  );
}
