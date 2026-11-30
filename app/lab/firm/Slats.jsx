import Image from 'next/image';
import { BUILDING, TITLE, PARAGRAPHS } from './content';
import s from './slats.module.css';

const SLATS = 6;

export default function Slats() {
  return (
    <section className={s.section}>
      <div className={s.words}>
        <h1>{TITLE}</h1>
        <div className={s.copy}>{PARAGRAPHS.map((p) => <p key={p}>{p}</p>)}</div>
      </div>
      {/* One photograph shared between six columns that rise into place. */}
      <div className={s.slats} aria-hidden="true">
        {Array.from({ length: SLATS }, (_, i) => (
          <span key={i} style={{ '--i': i }}>
            <b>
              <Image src={BUILDING} alt="" fill priority sizes="100vw" />
            </b>
          </span>
        ))}
      </div>
    </section>
  );
}
