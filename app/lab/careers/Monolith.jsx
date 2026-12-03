import Link from 'next/link';
import { BODY, LINK, TITLE } from './content';
import s from './monolith.module.css';

// One line of type as wide as the page. Everything else is quiet.
export default function Monolith() {
  return (
    <section className={s.section}>
      <h1><span>Interested in</span> <span>Joining?</span></h1>
      <div className={s.row}>
        <p>{BODY}</p>
        <Link href={LINK.href}>{LINK.label} <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}
