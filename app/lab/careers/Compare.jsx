import { EXPERIENCED, FRESH, INTERN_NAME, Internship } from './roles';
import s from './compare.module.css';

// Fresh and Experienced Counsel side by side, row against row. The same sentences, lined up.
const ROWS = [0, 1, 2, 4, 3];

export default function Compare() {
  return (
    <section className={s.section}>
      <div className={s.table}>
        <h2 className={s.head}>{FRESH.name}</h2>
        <h2 className={s.head}>{EXPERIENCED.name}</h2>
        {ROWS.map((e, i) => (
          <div key={i} className={s.pair}>
            <p>{FRESH.items[i]}</p>
            <p>{EXPERIENCED.items[e]}</p>
          </div>
        ))}
      </div>
      <article className={s.intern}>
        <h2>{INTERN_NAME}</h2>
        <div><Internship mail={s.mail} /></div>
      </article>
    </section>
  );
}
