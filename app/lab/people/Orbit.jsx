import { BODY, TITLE } from './content';
import s from './orbit.module.css';

const RINGS = [{ n: 6, d: 42, t: 46 }, { n: 10, d: 62, t: 70 }, { n: 15, d: 84, t: 100 }];

export default function Orbit() {
  return (
    <section className={s.section}>
      <div className={s.system}>
        {RINGS.map((r, ri) => (
          <div key={ri} className={s.ring} style={{ '--d': `${r.d}%`, '--t': `${r.t}s`, '--dir': ri % 2 ? -1 : 1 }} aria-hidden="true">
            {Array.from({ length: r.n }, (_, i) => <i key={i} style={{ '--a': `${(360 / r.n) * i}deg` }} />)}
          </div>
        ))}
        <div className={s.core}><h1>{TITLE}</h1></div>
      </div>
      <p>{BODY}</p>
    </section>
  );
}
