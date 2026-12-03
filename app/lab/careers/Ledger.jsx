'use client';
import { useState } from 'react';
import { EXPERIENCED, FRESH, INTERN_NAME, Internship } from './roles';
import s from './ledger.module.css';

const ROLES = [FRESH, EXPERIENCED, { name: INTERN_NAME }];

// Three ruled rows in big type. Click one to open it.
export default function Ledger() {
  const [open, setOpen] = useState(0);
  return (
    <section className={s.section}>
      <ul className={s.list}>
        {ROLES.map((r, n) => (
          <li key={r.name} data-open={open === n}>
            <h2>
              <button type="button" aria-expanded={open === n} aria-controls={`ledger-${n}`} onClick={() => setOpen(open === n ? -1 : n)}>
                <span>{r.name}</span>
                <i aria-hidden="true" />
              </button>
            </h2>
            <div id={`ledger-${n}`} className={s.drawer} role="region" aria-label={r.name}>
              <div>
                {r.items ? <ol>{r.items.map((t) => <li key={t}>{t}</li>)}</ol> : <div className={s.text}><Internship mail={s.mail} /></div>}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
