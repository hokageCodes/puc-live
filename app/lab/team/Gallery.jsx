import Link from 'next/link';
import { All, Head, Photo, href } from './parts';
import s from './gallery.module.css';

export default function Gallery({ people }) {
  return (
    <section className={s.section}>
      <Head />
      <ul className={s.grid}>
        {people.map((p) => (
          <li key={p.id}>
            <Link href={href(p)}>
              <span className={s.frame}><Photo person={p} /></span>
              <span className={s.name}>{p.name}</span>
              <span className={s.role}>{p.role}</span>
            </Link>
          </li>
        ))}
      </ul>
      <All />
    </section>
  );
}
