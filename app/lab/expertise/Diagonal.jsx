import Image from 'next/image';
import { BUILDING, TITLE } from './content';
import s from './diagonal.module.css';

export default function Diagonal() {
  return (
    <section className={s.section}>
      <h1>{TITLE}</h1>
      <div className={s.photo}>
        <div><Image src={BUILDING} alt="" fill priority sizes="(min-width: 900px) 62vw, 100vw" /></div>
      </div>
    </section>
  );
}
