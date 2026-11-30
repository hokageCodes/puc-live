import Link from 'next/link';
import { AREAS, href } from './content';
import { All, Head, Photo } from './parts';
import c from './shared.module.css';
import s from './notch.module.css';

export default function Notch() {
  return (
    <section className={c.section}>
      <Head />
      <ul className={c.grid}>
        {AREAS.map((a) => (
          <li key={a.id}>
            <Link href={href(a)} className={s.card}>
              <span className={s.photo}><Photo area={a} /></span>
              <span className={s.tab}>{a.title}</span>
              <span className={s.go} aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
      <All />
    </section>
  );
}
