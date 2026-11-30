import Link from 'next/link';
import { AREAS, ICONS, href } from './content';
import { All, Head, Photo } from './parts';
import c from './shared.module.css';
import s from './bento.module.css';

export default function Bento() {
  return (
    <section className={c.section}>
      <Head />
      <ul className={s.grid}>
        {AREAS.map((a, i) => {
          const Icon = ICONS[i];
          return (
            <li key={a.id}>
              <Link href={href(a)} className={s.tile}>
                <Photo area={a} sizes="(min-width: 900px) 600px, 95vw" />
                <span className={s.chip}>
                  <Icon aria-hidden="true" />
                  <span>{a.title}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <All />
    </section>
  );
}
