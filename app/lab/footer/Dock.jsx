import Image from 'next/image';
import Link from 'next/link';
import { LOGO, NAME, PAGES, RESOURCES } from './content';
import { Legal, Social } from './parts';
import s from './dock.module.css';

export default function Dock() {
  return (
    <footer className={s.footer}>
      <Link href="/" aria-label={NAME}>
        <Image src={LOGO} alt="" width={90} height={63} />
      </Link>
      <nav aria-label="Footer">
        <ul className={s.dock}>
          {PAGES.map(({ href, label, icon: Icon }) => (
            <li key={href}>
              <Link href={href}>
                <Icon aria-hidden="true" />
                <span>{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className={s.row}>
        <Link href={RESOURCES[1].href}>{RESOURCES[1].label}</Link>
        <Social />
      </div>
      <Legal />
    </footer>
  );
}
