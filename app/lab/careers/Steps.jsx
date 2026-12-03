import Link from 'next/link';
import { BODY, LINK } from './content';
import s from './steps.module.css';

// The three words step down to the right; the paragraph sits in the space they leave.
export default function Steps() {
  return (
    <section className={s.section}>
      <h1>
        <span style={{ '--i': 0 }}>Interested</span>{' '}
        <span style={{ '--i': 1 }}>in</span>{' '}
        <span style={{ '--i': 2 }}>Joining?</span>
      </h1>
      <div className={s.copy}>
        <p>{BODY}</p>
        <Link href={LINK.href}>{LINK.label} <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}
