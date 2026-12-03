import { EXPERIENCED, FRESH, INTERN_NAME, Internship } from './roles';
import s from './cards.module.css';

// Three raised cards with a green header, side by side.
export default function Cards() {
  return (
    <section className={s.section}>
      <div className={s.grid}>
        {[FRESH, EXPERIENCED].map((r) => (
          <article key={r.name} className={s.card}>
            <h2>{r.name}</h2>
            <ul>{r.items.map((t) => <li key={t}>{t}</li>)}</ul>
          </article>
        ))}
        <article className={s.card}>
          <h2>{INTERN_NAME}</h2>
          <div className={s.text}><Internship mail={s.mail} /></div>
        </article>
      </div>
    </section>
  );
}
