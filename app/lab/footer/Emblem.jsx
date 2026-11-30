import Image from 'next/image';
import Link from 'next/link';
import { LOGO, NAME, PAGES, RESOURCES, TAGLINE } from './content';
import { Legal, Social } from './parts';
import s from './emblem.module.css';

export default function Emblem() {
  return (
    <footer className={s.footer}>
      <Image src={LOGO} alt="" width={200} height={140} className={s.logo} />
      <p className={s.name}>{NAME}</p>
      <p className={s.line}>{TAGLINE}</p>
      <nav aria-label="Footer">
        <ul>
          {[...PAGES, RESOURCES[1]].map(({ href, label, icon: Icon }) => (
            <li key={href}>
              <Link href={href}>
                <Icon aria-hidden="true" />
                <span>{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <Social />
      <Legal />
    </footer>
  );
}
