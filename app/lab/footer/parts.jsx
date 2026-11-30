import Link from 'next/link';
import { NAME, SOCIAL } from './content';
import s from './parts.module.css';

export function Social({ className = '' }) {
  return (
    <ul className={`${s.social} ${className}`}>
      {SOCIAL.map(({ href, label, icon: Icon }) => (
        <li key={label}>
          <a href={href} target="_blank" rel="noreferrer" aria-label={label}>
            <Icon aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Legal({ className = '' }) {
  return (
    <p className={`${s.legal} ${className}`}>
      © {new Date().getFullYear()} <Link href="/">{NAME}™</Link>. All Rights Reserved.
    </p>
  );
}
