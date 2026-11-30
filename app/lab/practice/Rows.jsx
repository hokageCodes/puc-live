import Link from 'next/link';
import { AREAS, href } from './content';
import { All, Head, Photo } from './parts';
import c from './shared.module.css';
import s from './rows.module.css';

export default function Rows() {
  return (
    <section className={c.section}>
      <Head />
      <ul>
        {AREAS.map((a) => (
          <li key={a.id}>
            <Link href={href(a)} className={s.row}>
              <span className={s.band}><Photo area={a} sizes="100vw" loading="eager" /></span>
              <span className={s.name}>{a.title}</span>
              <span className={s.go} aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
      <All />
    </section>
  );
}
