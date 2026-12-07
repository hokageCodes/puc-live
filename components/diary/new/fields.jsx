'use client';

import s from './fields.module.css';

// Every field of the form, built once, so each layout only decides where they go.
export function Field({ label, optional, htmlFor, children, className = '' }) {
  return (
    <div className={`${s.field} ${className}`}>
      <label htmlFor={htmlFor}>{label}</label>
      {children}
    </div>
  );
}

export const Title = ({ f, id = 'd-title' }) => (
  <Field label="Matter title" htmlFor={id}>
    <input id={id} value={f.form.matterTitle} onChange={(e) => f.set('matterTitle', e.target.value)} placeholder="Matter title" required autoComplete="off" />
  </Field>
);

export const Reference = ({ f, id = 'd-ref' }) => (
  <Field label="Matter reference (optional)" htmlFor={id}>
    <input id={id} value={f.form.matterRef} onChange={(e) => f.set('matterRef', e.target.value)} placeholder="Matter reference (optional)" autoComplete="off" />
  </Field>
);

export const Court = ({ f, id = 'd-court' }) => (
  <>
    <Field label="Court" htmlFor={id}>
      <select id={id} value={f.form.courtSelect} onChange={(e) => f.setCourt(e.target.value)} required>
        <option value="">Select court and location</option>
        {f.groups.map((g) => (
          <optgroup key={g.label} label={g.label}>
            {g.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </optgroup>
        ))}
        <option value={f.OTHER}>Others (Tribunals or Arbitration) — type below</option>
      </select>
    </Field>
    {f.form.courtSelect === f.OTHER && (
      <Field label="Venue" htmlFor={`${id}-other`}>
        <input id={`${id}-other`} value={f.form.courtOther} onChange={(e) => f.set('courtOther', e.target.value)} placeholder="e.g. NICN Lagos, LMDC, arbitral tribunal, or other venue" />
      </Field>
    )}
  </>
);

export const DateField = ({ f, id = 'd-date' }) => (
  <Field label="Date" htmlFor={id}>
    <input id={id} type="date" value={f.form.appearanceDate} onChange={(e) => f.set('appearanceDate', e.target.value)} required />
  </Field>
);

export const Time = ({ f, id = 'd-time' }) => (
  <Field label="Time (optional)" htmlFor={id}>
    <input id={id} value={f.form.appearanceTime} onChange={(e) => f.set('appearanceTime', e.target.value)} placeholder="e.g. 10:00 or 10:30am" autoComplete="off" />
  </Field>
);

export const Status = ({ f, id = 'd-status' }) => (
  <Field label="Status" htmlFor={id}>
    <select id={id} value={f.form.status} onChange={(e) => f.set('status', e.target.value)} required>
      <option value="">Please select status</option>
      {(f.statuses || ['adjourned']).map((v) => <option key={v} value={v}>{v[0].toUpperCase() + v.slice(1)}</option>)}
    </select>
  </Field>
);

export const Notes = ({ f, id = 'd-notes', rows = 5 }) => (
  <Field label="Notes" htmlFor={id}>
    <textarea id={id} rows={rows} value={f.form.notes} onChange={(e) => f.set('notes', e.target.value)} placeholder="Notes" />
  </Field>
);

// Said in the form itself, before saving, what the diary will ask about.
export function Notices({ f }) {
  if (!f.notices.duplicate && !f.notices.team) return null;
  return (
    <div className={s.notices} role="status">
      {f.notices.duplicate && <p>This looks like an entry already in the diary. You will be asked to confirm when you save.</p>}
      {f.notices.team && <p>A teammate already has an appearance at this court on this day. You will be asked to confirm when you save.</p>}
    </div>
  );
}

export const Problem = ({ f }) => (f.error ? <div className={s.error} role="alert">{f.error}</div> : null);
