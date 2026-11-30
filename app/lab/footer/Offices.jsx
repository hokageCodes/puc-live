'use client';

import Image from 'next/image';
import Link from 'next/link';
import { LOGO, NAME, OFFICES, PAGES, RESOURCES } from './content';
import { Legal, Social } from './parts';
import s from './offices.module.css';

// Each office card leans towards the pointer.
const lean = (e) => {
  if (e.pointerType !== 'mouse') return;
  const b = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--ry', `${(((e.clientX - b.left) / b.width - 0.5) * 16).toFixed(2)}deg`);
  e.currentTarget.style.setProperty('--rx', `${((0.5 - (e.clientY - b.top) / b.height) * 12).toFixed(2)}deg`);
};
const rest = (e) => {
  e.currentTarget.style.removeProperty('--rx');
  e.currentTarget.style.removeProperty('--ry');
};

export default function Offices() {
  return (
    <footer className={s.footer}>
      <ul className={s.cards}>
        {OFFICES.map((o) => (
          <li key={o.city} onPointerMove={lean} onPointerLeave={rest}>
            <div className={s.card}>
              <span className={s.photo}><Image src={o.image} alt="" fill sizes="(min-width: 900px) 360px, 90vw" /></span>
              <h2>{o.city}</h2>
              <address>{o.address}</address>
              <p>{o.phone}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className={s.bar}>
        <Link href="/" className={s.brand}>
          <Image src={LOGO} alt="" width={74} height={52} />
          <span>{NAME}</span>
        </Link>
        <nav aria-label="Footer">
          <ul>
            {PAGES.slice(1).map((p) => <li key={p.href}><Link href={p.href}>{p.label}</Link></li>)}
            <li><Link href={RESOURCES[1].href}>{RESOURCES[1].label}</Link></li>
          </ul>
        </nav>
        <Social />
      </div>
      <Legal className={s.legal} />
    </footer>
  );
}
