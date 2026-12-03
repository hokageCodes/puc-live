import Link from 'next/link';
import { BODY, LINK, TITLE } from './content';
import s from './frame.module.css';

// The title page of a brief: a ruled frame, centred type, nothing else.
export default function Frame() {
  return (
    <section className={s.section}>
      <div className={s.frame}>
        <i className={s.rule} aria-hidden="true" />
        <h1>{TITLE}</h1>
        <i className={s.rule} aria-hidden="true" />
        <p>{BODY}</p>
        <Link href={LINK.href}>{LINK.label} <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}
