import Image from 'next/image';
import { BUILDING, LIBRARY, TITLE, PARAGRAPHS } from './content';
import s from './split.module.css';

export default function Split() {
  return (
    <section className={s.section}>
      <div className={s.words}>
        <h1>{TITLE}</h1>
        {PARAGRAPHS.map((p) => <p key={p}>{p}</p>)}
      </div>
      <div className={s.scene}>
        <span className={s.main}><Image src={LIBRARY} alt="" fill priority sizes="(min-width: 900px) 42vw, 90vw" /></span>
        <span className={s.card}><Image src={BUILDING} alt="" fill priority sizes="(min-width: 900px) 24vw, 55vw" /></span>
      </div>
    </section>
  );
}
