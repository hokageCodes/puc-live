import Image from 'next/image';
import { BUILDING, TITLE } from './content';
import s from './marquee.module.css';

export default function Marquee() {
  return (
    <section className={s.section}>
      <h1 className={s.name}>{TITLE}</h1>
      {/* The same words repeat across a photograph, drifting slowly. Decorative. */}
      <div className={s.band} aria-hidden="true">
        <Image src={BUILDING} alt="" fill priority sizes="100vw" />
        <div className={s.track}>
          {Array.from({ length: 4 }, (_, i) => <span key={i}>{TITLE}&nbsp;·&nbsp;</span>)}
        </div>
      </div>
    </section>
  );
}
