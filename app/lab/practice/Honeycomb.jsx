import Image from 'next/image';
import Link from 'next/link';
import { AREAS } from './content';
import { ICONS } from './icons';
import { All, Head, href } from './parts';
import s from './honeycomb.module.css';

export default function Honeycomb() {
  return (
    <section className={s.section}>
      <Head />
      <ul className={s.comb}>
        {AREAS.map((a, i) => {
          const Icon = ICONS[i];
          return (
            <li key={a.id}>
              <Link href={href(a)}>
                <Image src={a.image} alt="" fill sizes="(min-width: 900px) 320px, 50vw" />
                <Icon aria-hidden="true" />
                <span>{a.title}</span>
              </Link>
            </li>
          );
        })}
      </ul>
      <All />
    </section>
  );
}
