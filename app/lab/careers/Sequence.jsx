import Link from 'next/link';
import { BODY, LINK, PHOTO, TITLE } from './content';
import s from './sequence.module.css';

// A title sequence: a slow push-in on a green duotone of the tower, words arriving one after another.
export default function Sequence() {
  const words = TITLE.split(' ');
  return (
    <section className={s.section}>
      <img src={PHOTO} alt="" className={s.photo} fetchPriority="high" />
      <div className={s.tint} />
      <div className={s.vignette} />
      <div className={s.copy}>
        <h1>{words.map((w, i) => <span key={w} style={{ '--i': i }}>{w} </span>)}</h1>
        <i className={s.rule} aria-hidden="true" />
        <p>{BODY}</p>
        <Link href={LINK.href}>{LINK.label} <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}
