import Link from 'next/link';
import { AREAS, ICONS, href } from './content';
import { All, Head, Photo } from './parts';
import c from './shared.module.css';
import s from './folders.module.css';

export default function Folders() {
  return (
    <section className={c.section}>
      <Head />
      <ul className={c.grid}>
        {AREAS.map((a, i) => {
          const Icon = ICONS[i];
          return (
            <li key={a.id}>
              <Link href={href(a)} className={s.folder}>
                <span className={s.back} />
                <span className={s.sheet}><Photo area={a} /></span>
                <span className={s.front}>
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
