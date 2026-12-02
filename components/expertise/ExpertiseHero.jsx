import Image from 'next/image';
import s from './ExpertiseHero.module.css';

const LIBRARY = '/assets/img/firm.webp';
const TITLE = 'OUR EXPERTISE';

const N = 7;

export default function ExpertiseHero() {
  return (
    <div className={s.section}>
      {/* The library, cut into columns like the spines of a shelf, rising into place. */}
      <div className={s.shelf} aria-hidden="true">
        {Array.from({ length: N }, (_, i) => (
          <span key={i} style={{ '--i': i }}>
            <b><Image src={LIBRARY} alt="" fill priority sizes="100vw" /></b>
          </span>
        ))}
      </div>
      <h1 className={s.title}>{TITLE}</h1>
    </div>
  );
}
