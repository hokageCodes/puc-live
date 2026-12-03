import Link from 'next/link';
import { BODY, LINK, PHOTO, TITLE } from './content';
import s from './reel.module.css';

// One photograph, seen as a reel of close-ups of the building. Hover to hold a frame.
const FRAMES = [
  { pos: '50% 0%', zoom: 1.1 }, { pos: '8% 40%', zoom: 2.3 }, { pos: '92% 30%', zoom: 2.1 },
  { pos: '60% 70%', zoom: 1.9 }, { pos: '18% 8%', zoom: 2.6 }, { pos: '50% 100%', zoom: 1.5 },
  { pos: '88% 85%', zoom: 2.2 },
];

export default function Reel() {
  const strip = [...FRAMES, ...FRAMES];
  return (
    <section className={s.section}>
      <h1>{TITLE}</h1>
      <div className={s.reel} aria-hidden="true">
        <div className={s.track}>
          {strip.map((f, i) => (
            <figure key={i} className={s.frame} style={{ '--r': i % 2 ? '1.4deg' : '-1.4deg' }}>
              <img src={PHOTO} alt="" loading={i < 4 ? 'eager' : 'lazy'} style={{ objectPosition: f.pos, scale: f.zoom, transformOrigin: f.pos }} />
            </figure>
          ))}
        </div>
      </div>
      <div className={s.copy}>
        <p>{BODY}</p>
        <Link href={LINK.href}>{LINK.label} <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}
