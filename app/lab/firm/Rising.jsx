import Image from 'next/image';
import { BUILDING, TITLE, PARAGRAPHS } from './content';
import s from './rising.module.css';

export default function Rising() {
  return (
    <section className={s.section}>
      <Image src={BUILDING} alt="" fill priority sizes="100vw" className={s.photo} />
      <div className={s.words}>
        <h1 aria-label={TITLE}>
          {TITLE.split(' ').map((w, i) => (
            <span key={i} aria-hidden="true"><b style={{ '--i': i }}>{w}</b> </span>
          ))}
        </h1>
        <div className={s.copy}>{PARAGRAPHS.map((p) => <p key={p}>{p}</p>)}</div>
      </div>
    </section>
  );
}
