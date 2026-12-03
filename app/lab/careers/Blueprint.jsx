import Link from 'next/link';
import { BODY, LINK, PHOTO, TITLE } from './content';
import s from './blueprint.module.css';

// An architect's elevation of the tower draws itself in, then the real photograph develops inside the glass.
const lines = [];
const add = (d, w = 1, o = 0.9) => lines.push({ d, w, o });
// ground, cornice, piers
add('M60 548 H940', 2);
add('M292 96 H708 V122 H292 Z', 2);
add('M272 122 H728 V146 H272 Z', 2);
add('M300 146 V548 M356 146 V548 M644 146 V548 M700 146 V548', 2);
// glass grid
for (let x = 380; x <= 620; x += 24) add(`M${x} 156 V548`, 1, 0.45);
for (let y = 178; y <= 530; y += 22) add(`M356 ${y} H644`, 1, 0.45);
// dimension line
add('M200 96 V548 M190 96 H210 M190 548 H210 M190 322 H210', 1.2, 0.7);
add('M356 580 H644 M356 570 V590 M644 570 V590', 1.2, 0.7);
add('M760 96 H820 M760 548 H820', 1, 0.5);

export default function Blueprint() {
  return (
    <section className={s.section}>
      <svg className={s.drawing} viewBox="160 70 680 540" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <defs><clipPath id="glass"><rect x="356" y="146" width="288" height="402" /></clipPath></defs>
        <image href={PHOTO} x="276" y="120" width="448" height="440" preserveAspectRatio="xMidYMid slice" clipPath="url(#glass)" className={s.photo} />
        {lines.map((l, i) => (
          <path key={i} d={l.d} pathLength="1" className={s.line} style={{ '--i': i, strokeWidth: l.w, opacity: l.o }} />
        ))}
      </svg>
      <div className={s.copy}>
        <h1>{TITLE}</h1>
        <p>{BODY}</p>
        <Link href={LINK.href}>{LINK.label} <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}
