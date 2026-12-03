import Link from 'next/link';
import { BODY, LINK, TITLE } from './content';
import s from './query.module.css';

// The question mark from the title, drawn enormous, is the only graphic on the page.
export default function Query() {
  return (
    <section className={s.section}>
      <span className={s.mark} aria-hidden="true">?</span>
      <div className={s.copy}>
        <h1>{TITLE}</h1>
        <p>{BODY}</p>
        <Link href={LINK.href}>{LINK.label} <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}
