'use client';

import { VALUES } from './content';
import { Head, Icon } from './parts';
import c from './cards.module.css';
import s from './float.module.css';

// The card leans towards the pointer; icon and words float above its surface.
const lean = (e) => {
  if (e.pointerType !== 'mouse') return;
  const b = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--ry', `${(((e.clientX - b.left) / b.width - 0.5) * 22).toFixed(2)}deg`);
  e.currentTarget.style.setProperty('--rx', `${((0.5 - (e.clientY - b.top) / b.height) * 18).toFixed(2)}deg`);
};
const rest = (e) => {
  e.currentTarget.style.removeProperty('--rx');
  e.currentTarget.style.removeProperty('--ry');
};

export default function Float() {
  return (
    <section className={c.section}>
      <Head />
      <ul className={c.grid}>
        {VALUES.map((v, i) => (
          <li key={v.title} onPointerMove={lean} onPointerLeave={rest}>
            <div className={s.card}>
              <span className={s.badge}><Icon index={i} /></span>
              <h3>{v.title}</h3>
              <p>{v.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
