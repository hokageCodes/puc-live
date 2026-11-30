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
  return person.photo ? <img src={person.photo} alt="" loading="lazy" className={`${s.photo} ${className}`} /> : null;
}
