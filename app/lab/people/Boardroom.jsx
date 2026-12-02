import { BODY, TITLE } from './content';
import s from './boardroom.module.css';

const SIDE = 8;
const chairs = [
  ...Array.from({ length: SIDE }, (_, i) => ({ x: 190 + i * 88, y: 82 })),
  ...Array.from({ length: SIDE }, (_, i) => ({ x: 190 + i * 88, y: 378 })),
  { x: 78, y: 230 }, { x: 922, y: 230 },
];

export default function Boardroom() {
  return (
    <section className={s.section}>
      <div className={s.room}>
        <svg viewBox="0 0 1000 460" aria-hidden="true">
          <rect x="130" y="112" width="740" height="236" rx="118" className={s.table} />
          <rect x="146" y="126" width="708" height="208" rx="104" className={s.inlay} />
          {chairs.map((c, i) => <circle key={i} cx={c.x} cy={c.y} r="28" className={s.chair} style={{ '--i': i }} />)}
        </svg>
        <h1>{TITLE}</h1>
      </div>
      <p>{BODY}</p>
    </section>
  );
}
