'use client';
import { useRef, useState } from 'react';
import { EXPERIENCED, FRESH, INTERN_NAME, Internship } from './roles';
import s from './tabs.module.css';

const ROLES = [FRESH, EXPERIENCED, { name: INTERN_NAME }];

// Pick a role on the left; its requirements appear on a raised card on the right.
export default function Tabs() {
  const [i, setI] = useState(0);
  const refs = useRef([]);
  const key = (e) => {
    const n = ROLES.length;
    const to = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? (i + 1) % n : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? (i + n - 1) % n : null;
    if (to === null) return;
    e.preventDefault();
    setI(to);
    refs.current[to]?.focus();
  };
  const role = ROLES[i];
  return (
    <section className={s.section}>
      <div className={s.wrap}>
        <div className={s.list} role="tablist" aria-label="Roles" onKeyDown={key}>
          {ROLES.map((r, n) => (
            <button
              key={r.name}
              ref={(el) => (refs.current[n] = el)}
              id={`role-tab-${n}`}
              role="tab"
              type="button"
              aria-selected={i === n}
              aria-controls="role-panel"
              tabIndex={i === n ? 0 : -1}
              onClick={() => setI(n)}
            >
              {r.name}
            </button>
          ))}
        </div>
        <div id="role-panel" role="tabpanel" aria-labelledby={`role-tab-${i}`} className={s.panel} key={i}>
          <h2>{role.name}</h2>
          {role.items ? <ul>{role.items.map((t) => <li key={t}>{t}</li>)}</ul> : <div className={s.text}><Internship mail={s.mail} /></div>}
        </div>
      </div>
    </section>
  );
}
