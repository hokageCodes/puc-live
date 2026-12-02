import Link from 'next/link';
import { BODY, CAREERS, CONTACT, TITLE } from './content';
import s from './envelope.module.css';

export default function Envelope() {
  return (
    <section className={s.section}>
      <div className={s.env}>
        <div className={s.letter}>
          <h2>{TITLE}</h2><p>{BODY}</p>
          <div className={s.btns}>
            <Link href={CONTACT.href} className={s.primary}>{CONTACT.label}</Link>
            <Link href={CAREERS.href} className={s.ghost}>{CAREERS.label}</Link>
          </div>
        </div>
        <span className={s.front} aria-hidden="true" />
      </div>
    </section>
  );
}
