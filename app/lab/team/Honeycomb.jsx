import Link from 'next/link';
import { All, Head, Photo, href } from './parts';
import s from './honeycomb.module.css';

export default function Honeycomb({ people }) {
  return (
    <section className={s.section}>
      <Head />
      <ul className={s.comb}>
        {people.map((p) => (
          <li key={p.id}>
            <Link href={href(p)}>
              <Photo person={p} />
              <span className={s.caption}>
                <span className={s.name}>{p.name}</span>
                <span className={s.role}>{p.role}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <All />
    </section>
  );
}
