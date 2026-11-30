import Image from 'next/image';
import { BUILDING, TITLE, PARAGRAPHS } from './content';
import s from './notch.module.css';

export default function Notch() {
  return (
    <section className={s.section}>
      <div className={s.hero}>
        <div className={s.photo}><Image src={BUILDING} alt="" fill priority sizes="100vw" /></div>
        <h1 className={s.tab}>{TITLE}</h1>
      </div>
      <div className={s.copy}>{PARAGRAPHS.map((p) => <p key={p}>{p}</p>)}</div>
    </section>
  );
}
