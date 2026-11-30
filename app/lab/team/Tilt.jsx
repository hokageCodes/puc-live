'use client';

import Link from 'next/link';
import { All, Face, Head, href } from './parts';
import c from './cards.module.css';
import s from './tilt.module.css';

// The card leans towards the pointer; its layers sit at different depths.
function lean(e) {
  if (e.pointerType !== 'mouse') return;
  const box = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - box.left) / box.width - 0.5;
  const y = (e.clientY - box.top) / box.height - 0.5;
  e.currentTarget.style.setProperty('--ry', `${(x * 18).toFixed(2)}deg`);
  e.currentTarget.style.setProperty('--rx', `${(-y * 14).toFixed(2)}deg`);
}

const rest = (e) => {
  e.currentTarget.style.removeProperty('--rx');
  e.currentTarget.style.removeProperty('--ry');
};

export default function Tilt({ people }) {
  return (
    <section className={c.section}>
      <Head />
      <ul className={c.grid}>
        {people.map((p) => (
          <li key={p.id} onPointerMove={lean} onPointerLeave={rest}>
            <Link href={href(p)} className={`${c.card} ${s.tilt}`}>
              <Face person={p} />
            </Link>
          </li>
        ))}
      </ul>
      <All />
    </section>
  );
}
