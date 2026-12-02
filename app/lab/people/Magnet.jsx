'use client';
import Link from 'next/link';
import { BODY, CAREERS, CONTACT, TITLE } from './content';
import s from './magnet.module.css';

// The big button leans towards the pointer as it nears.
const pull = (e) => {
  if (e.pointerType !== 'mouse') return;
  const b = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--x', `${((e.clientX - b.left) / b.width - 0.5) * 36}px`);
  e.currentTarget.style.setProperty('--y', `${((e.clientY - b.top) / b.height - 0.5) * 28}px`);
};
const release = (e) => { e.currentTarget.style.removeProperty('--x'); e.currentTarget.style.removeProperty('--y'); };

export default function Magnet() {
  return (
    <section className={s.section}>
      <h2>{TITLE}</h2>
      <p>{BODY}</p>
      <div className={s.field} onPointerMove={pull} onPointerLeave={release}>
        <Link href={CONTACT.href} className={s.big}><span>{CONTACT.label}</span></Link>
      </div>
      <Link href={CAREERS.href} className={s.second}>{CAREERS.label} <span aria-hidden="true">→</span></Link>
    </section>
  );
}
