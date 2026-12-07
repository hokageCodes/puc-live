'use client';

import Link from 'next/link';
import { Check } from 'lucide-react';
import { Court, DateField, Notes, Notices, Problem, Reference, Status, Time, Title } from './fields';
import fs from './fields.module.css';
import s from './docket.module.css';

// Desktop layout: one raised sheet in three numbered sections, with Save always in reach.
export default function Docket({ f, title = 'New diary entry', sub = 'Add a court appearance for your team diary.' }) {
  return (
    <form onSubmit={f.onSubmit} className={s.page}>
      <header className={fs.heading}>
        <div>
          <h1>{title}</h1>
          <p>{sub}</p>
        </div>
        <Link href={f.backHref}>← Back to calendar</Link>
      </header>

      <Problem f={f} />
      <Notices f={f} />

      <div className={s.sheet}>
        <section className={s.section}>
          <h2><b aria-hidden="true">1</b> The matter</h2>
          <div className={s.grid}><Title f={f} /><Reference f={f} /></div>
        </section>
        <section className={s.section}>
          <h2><b aria-hidden="true">2</b> The hearing</h2>
          <div className={s.grid}>
            <div className={s.wide}><Court f={f} /></div>
            <DateField f={f} />
            <Time f={f} />
          </div>
        </section>
        <section className={s.section}>
          <h2><b aria-hidden="true">3</b> Status and notes</h2>
          <div className={s.grid}>
            <Status f={f} />
            <div className={s.wide}><Notes f={f} rows={5} /></div>
          </div>
        </section>

        <div className={s.bar}>
          {f.onDelete && <button type="button" className={s.delete} onClick={f.onDelete} disabled={f.submitting}>Delete entry</button>}
          <Link href={f.backHref} className={s.cancel}>Cancel</Link>
          <button type="submit" disabled={f.submitting} className={fs.save}>
            {f.submitting ? 'Saving...' : <><Check aria-hidden="true" /> Save entry</>}
          </button>
        </div>
      </div>
    </form>
  );
}
