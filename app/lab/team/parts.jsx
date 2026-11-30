/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import s from './parts.module.css';

export function Head() {
  return <h2 className={s.head}>LEADERSHIP &amp; EXECUTIVE TEAM</h2>;
}

export function All() {
  return (
    <div className={s.all}>
      <Link href="/people">See Full Team <span aria-hidden="true">→</span></Link>
    </div>
  );
}

export const href = (p) => `/people/${p.id}`;

export function Photo({ person, className = '' }) {
  return person.photo ? <img src={person.photo} alt="" loading="lazy" draggable={false} className={`${s.photo} ${className}`} /> : null;
}

// The face every card style shares: portrait over a name plate.
export function Face({ person }) {
  return (
    <>
      <span className={s.portrait}><Photo person={person} /></span>
      <span className={s.plate}>
        <span className={s.name}>{person.name}</span>
        <span className={s.role}>{person.role}</span>
      </span>
    </>
  );
}
