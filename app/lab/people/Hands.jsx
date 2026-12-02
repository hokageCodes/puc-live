import Image from 'next/image';
import { ART, BODY, TITLE } from './content';
import s from './hands.module.css';

export default function Hands() {
  return (
    <section className={s.section}>
      <div className={s.words}><h1>{TITLE}</h1><p>{BODY}</p></div>
      {/* The painting of hands opens down the middle, like doors, to reveal the title. */}
      <div className={`${s.half} ${s.left}`} aria-hidden="true"><Image src={ART} alt="" fill priority sizes="100vw" /></div>
      <div className={`${s.half} ${s.right}`} aria-hidden="true"><Image src={ART} alt="" fill priority sizes="100vw" /></div>
    </section>
  );
}
