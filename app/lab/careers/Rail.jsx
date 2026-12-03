import { EXPERIENCED, FRESH, INTERN_NAME, Internship } from './roles';
import s from './rail.module.css';

// The role's name stays pinned on the left while its requirements pass by in large type.
const ROLES = [FRESH, EXPERIENCED, { name: INTERN_NAME }];

export default function Rail() {
  return (
    <section className={s.section}>
      {ROLES.map((r) => (
        <div key={r.name} className={s.role}>
          <h2>{r.name}</h2>
          {r.items ? <ul>{r.items.map((t) => <li key={t}>{t}</li>)}</ul> : <div className={s.text}><Internship mail={s.mail} /></div>}
        </div>
      ))}
    </section>
  );
}
