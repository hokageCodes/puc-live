import { EXPERIENCED, FRESH, INTERN_NAME, Internship } from './roles';
import s from './stairs.module.css';

// Three raised steps, rising left to right: Internship, then Fresh Counsel, then Experienced Counsel.
const STEPS = [{ name: INTERN_NAME }, FRESH, EXPERIENCED];

export default function Stairs() {
  return (
    <section className={s.section}>
      <div className={s.stairs}>
        {STEPS.map((r, n) => (
          <article key={r.name} className={s.step} style={{ '--n': n }}>
            <h2>{r.name}</h2>
            {r.items ? <ul>{r.items.map((t) => <li key={t}>{t}</li>)}</ul> : <div className={s.text}><Internship mail={s.mail} /></div>}
          </article>
        ))}
        <span className={s.up} aria-hidden="true">↗</span>
      </div>
    </section>
  );
}
