import Link from 'next/link';
import { All, Face, Head, href } from './parts';
import c from './cards.module.css';
import s from './blocks.module.css';

export default function Blocks({ people }) {
  return (
    <section className={c.section}>
      <Head />
      <ul className={c.grid}>
        {people.map((p) => (
          <li key={p.id}>
            <Link href={href(p)} className={s.block}>
              <span className={`${c.card} ${s.face}`}><Face person={p} /></span>
              <span className={s.side} aria-hidden="true" />
              <span className={s.foot} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
      <All />
    </section>
  );
}
