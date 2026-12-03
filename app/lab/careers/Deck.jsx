import { EXPERIENCED, FRESH, INTERN_NAME, Internship } from './roles';
import s from './deck.module.css';

// Cards stack up as you scroll: each one slides over the one before it.
export default function Deck() {
  return (
    <section className={s.section}>
      {[FRESH, EXPERIENCED].map((r, n) => (
        <article key={r.name} className={s.card} style={{ '--n': n }}>
          <h2>{r.name}</h2>
          <ul>{r.items.map((t) => <li key={t}>{t}</li>)}</ul>
        </article>
      ))}
      <article className={s.card} style={{ '--n': 2 }}>
        <h2>{INTERN_NAME}</h2>
        <div className={s.text}><Internship mail={s.mail} /></div>
      </article>
    </section>
  );
}
