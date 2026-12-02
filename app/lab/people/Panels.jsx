import Link from 'next/link';
import { BODY, CAREERS, CONTACT, TITLE } from './content';
import s from './panels.module.css';

export default function Panels() {
  return (
    <section className={s.section}>
      <header><h2>{TITLE}</h2><p>{BODY}</p></header>
      <div className={s.row}>
        <Link href={CONTACT.href} className={s.a}><span>{CONTACT.label}</span><i aria-hidden="true">→</i></Link>
        <Link href={CAREERS.href} className={s.b}><span>{CAREERS.label}</span><i aria-hidden="true">→</i></Link>
      </div>
    </section>
  );
}
