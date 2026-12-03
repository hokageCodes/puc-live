import Link from 'next/link';
import { BODY, LINK } from './content';
import s from './slab.module.css';

// A full green slab, split by one hairline: the question on the left, the answer on the right.
export default function Slab() {
  return (
    <section className={s.section}>
      <h1><span>Interested</span> <span>in</span> <span>Joining?</span></h1>
      <div className={s.answer}>
        <p>{BODY}</p>
        <Link href={LINK.href}>{LINK.label} <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}
