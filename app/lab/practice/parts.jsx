import Image from 'next/image';
import Link from 'next/link';
import s from './parts.module.css';

export function Head() {
  return (
    <div className={s.head}>
      <h2>OUR PRACTICE AREAS</h2>
      <p>Pioneering legal excellence through innovation, integrity, and unwavering commitment to justice.</p>
    </div>
  );
}

export function All() {
  return (
    <div className={s.all}>
      <Link href="/expertise">See All Practice Areas <span aria-hidden="true">→</span></Link>
    </div>
  );
}

export function Photo({ area, sizes = '(min-width: 900px) 360px, 90vw', loading }) {
  return <Image src={area.image} alt="" fill sizes={sizes} loading={loading} fetchPriority={loading ? 'low' : undefined} className={s.photo} />;
}
