import Image from 'next/image';
import { LIBRARY, TITLE } from './content';
import s from './volumes.module.css';

const N = 7;

export default function Volumes() {
  return (
    <section className={s.section}>
      {/* The library, cut into columns like the spines of a shelf, rising into place. */}
      <div className={s.shelf} aria-hidden="true">
        {Array.from({ length: N }, (_, i) => (
          <span key={i} style={{ '--i': i }}>
            <b><Image src={LIBRARY} alt="" fill priority sizes="100vw" /></b>
          </span>
        ))}
      </div>
      <h1 className={s.title}>{TITLE}</h1>
    </section>
  );
}
