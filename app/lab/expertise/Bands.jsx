import Image from 'next/image';
import { ART, BUILDING, LIBRARY, TITLE } from './content';
import s from './bands.module.css';

const BANDS = [
  { src: LIBRARY, position: '50% 60%' },
  { src: BUILDING, position: '50% 30%' },
  { src: ART, position: '50% 55%' },
];

export default function Bands() {
  return (
    <section className={s.section}>
      <div className={s.stack} aria-hidden="true">
        {BANDS.map((b, i) => (
          <span key={b.src} style={{ '--i': i }}>
            <Image src={b.src} alt="" fill priority={i === 0} sizes="100vw" style={{ objectPosition: b.position }} />
          </span>
        ))}
      </div>
      <h1>{TITLE}</h1>
    </section>
  );
}
