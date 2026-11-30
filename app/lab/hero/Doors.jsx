import Image from 'next/image';
import { BUILDING, Cta, LINE, NAME } from './parts';
import s from './doors.module.css';

// Opens once on arrival: two green doors part to reveal the firm. CSS only.
export default function Doors() {
  return (
    <section className={s.stage}>
      <Image src={BUILDING} alt="" fill priority sizes="100vw" className={s.photo} />
      <div className={s.words}>
        <h1>{NAME}</h1>
        <p>{LINE}</p>
        <Cta light />
      </div>
      <div className={`${s.door} ${s.left}`} aria-hidden="true" />
      <div className={`${s.door} ${s.right}`} aria-hidden="true" />
    </section>
  );
}
