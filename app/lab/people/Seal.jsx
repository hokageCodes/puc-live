import Link from 'next/link';
import { BODY, CAREERS, CONTACT, TITLE } from './content';
import s from './seal.module.css';

export default function Seal() {
  const ring = `${CONTACT.label.toUpperCase()} · ${CONTACT.label.toUpperCase()} · ${CONTACT.label.toUpperCase()} · `;
  return (
    <section className={s.section}>
      <div className={s.words}><h2>{TITLE}</h2><p>{BODY}</p>
        <Link href={CAREERS.href} className={s.second}>{CAREERS.label} <span aria-hidden="true">→</span></Link>
      </div>
      <Link href={CONTACT.href} className={s.seal} aria-label={CONTACT.label}>
        <svg viewBox="0 0 200 200" aria-hidden="true">
          <defs><path id="circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
          <text><textPath href="#circle" startOffset="0">{ring}</textPath></text>
        </svg>
        <b aria-hidden="true">→</b>
      </Link>
    </section>
  );
}
