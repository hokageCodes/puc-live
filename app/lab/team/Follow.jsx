'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { All, Head, Photo, href } from './parts';
import s from './follow.module.css';

export default function Follow({ people }) {
  const area = useRef(null);
  const [active, setActive] = useState(null);

  // The portrait trails the pointer; position is written straight to CSS.
  const move = (e) => {
    if (e.pointerType !== 'mouse') return;
    const box = area.current.getBoundingClientRect();
    area.current.style.setProperty('--x', `${e.clientX - box.left}px`);
    area.current.style.setProperty('--y', `${e.clientY - box.top}px`);
  };

  return (
    <section className={s.section}>
      <Head />
      <div ref={area} className={s.area} onPointerMove={move} onPointerLeave={() => setActive(null)} data-on={active !== null}>
        <ul>
          {people.map((p, i) => (
            <li key={p.id} data-active={active === i}>
              <Link href={href(p)} onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)} onBlur={() => setActive(null)}>
                <span className={s.inline}><Photo person={p} /></span>
                <span>
                  <span className={s.name}>{p.name}</span>
                  <span className={s.role}>{p.role}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className={s.float} aria-hidden="true">
          {people.map((p, i) => (
            <div key={p.id} data-show={active === i}><Photo person={p} /></div>
          ))}
        </div>
      </div>
      <All />
    </section>
  );
}
