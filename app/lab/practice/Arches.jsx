import Link from 'next/link';
import { AREAS, href } from './content';
import { All, Head, Photo } from './parts';
import c from './shared.module.css';
import s from './arches.module.css';

export default function Arches() {
  return (
    <section className={c.section}>
      <Head />
      <ul className={s.row}>
        {AREAS.map((a) => (
          <li key={a.id}>
            <Link href={href(a)}>
              <span className={s.arch}><Photo area={a} sizes="(min-width: 900px) 220px, 45vw" /></span>
              <span className={s.name}>{a.title}</span>
            </Link>
          </li>
        ))}
      </ul>
      <All />
    </section>
  );
}
