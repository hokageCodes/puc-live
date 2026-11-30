import Link from 'next/link';
import { LINE, TITLE } from './content';
import s from './parts.module.css';

export function Head() {
  return (
    <div className={s.head}>
      <h2>{TITLE}</h2>
      <p>{LINE}</p>
    </div>
  );
}

export function All() {
  return (
    <div className={s.all}>
      <Link href="/expertise">See All Practice Areas <span aria-hidden="true">→</span></Link>
    </div>
  );
}

export const href = (area) => `/expertise#${area.id}`;
