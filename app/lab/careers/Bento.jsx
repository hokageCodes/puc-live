import { EXPERIENCED, FRESH, INTERN_NAME, Internship } from './roles';
import s from './bento.module.css';

// Every requirement is its own raised tile, in a band led by the role's name.
export default function Bento() {
  return (
    <section className={s.section}>
      {[FRESH, EXPERIENCED].map((r) => (
        <div key={r.name} className={s.band}>
          <h2 className={s.name}>{r.name}</h2>
          {r.items.map((t, i) => <p key={t} className={s.tile} data-i={i}>{t}</p>)}
        </div>
      ))}
      <div className={`${s.band} ${s.intern}`}>
        <h2 className={s.name}>{INTERN_NAME}</h2>
        <div className={s.tile}><Internship mail={s.mail} /></div>
      </div>
    </section>
  );
}
