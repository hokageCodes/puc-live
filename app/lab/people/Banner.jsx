import Link from 'next/link';
import { BODY, CAREERS, CONTACT, TITLE } from './content';
import s from './banner.module.css';

export default function Banner() {
  return (
    <section className={s.section}>
      <div className={s.ticker} aria-hidden="true"><div>{Array.from({ length: 6 }, (_, i) => <span key={i}>{TITLE}&nbsp;·&nbsp;</span>)}</div></div>
      <div className={s.body}>
        <h2 className={s.sr}>{TITLE}</h2>
        <p>{BODY}</p>
        <div className={s.btns}>
          <Link href={CONTACT.href} className={s.primary}>{CONTACT.label} <span aria-hidden="true">→</span></Link>
          <Link href={CAREERS.href} className={s.ghost}>{CAREERS.label}</Link>
        </div>
      </div>
    </section>
  );
}
