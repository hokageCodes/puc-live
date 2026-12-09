'use client';

import { CalendarDays, FilePlus2, Loader2, Upload, X } from 'lucide-react';
import { ATTACHMENT_ACCEPT, COVERAGE } from './useRequestForm';
import s from './request.module.css';

export const Field = ({ label, hint, children, className = '' }) => (
  <label className={`${s.field} ${className}`}>
    <span className={s.label}>{label}</span>
    {children}
    {hint ? <small className={s.hint}>{hint}</small> : null}
  </label>
);

export const TypeSelect = ({ f, className = s.input }) => (
  <select value={f.leaveType} onChange={(e) => f.setLeaveType(e.target.value)} className={className} aria-label="Leave type">
    <option value="">Select a leave type</option>
    {f.types.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
  </select>
);

export const TypeChips = ({ f }) => (
  <div className={s.chips} role="radiogroup" aria-label="Leave type">
    {f.types.map((t) => (
      <button key={t.value} type="button" role="radio" aria-checked={f.leaveType === t.value} onClick={() => f.setLeaveType(t.value)}>{t.label}</button>
    ))}
  </div>
);

export const Dates = ({ f, className = s.input }) => (
  <>
    <input type="date" aria-label="Start date" value={f.startDate} onChange={(e) => f.setStartDate(e.target.value)} className={className} />
    <input type="date" aria-label="End date" value={f.endDate} min={f.startDate || undefined} onChange={(e) => f.setEndDate(e.target.value)} className={className} />
  </>
);

// What the dates cost, and what is left to spend.
export function Days({ f }) {
  if (!f.startDate || !f.endDate) return null;
  const over = f.left != null && f.workingDays > f.left;
  return (
    <p className={s.days} data-bad={f.workingDays <= 0 || over}>
      <CalendarDays aria-hidden="true" />
      {f.workingDays <= 0
        ? 'No working days in this range (weekends are not counted).'
        : <span><b>{f.workingDays}</b> working {f.workingDays === 1 ? 'day' : 'days'}, weekends not counted{f.left != null ? (over ? ` · more than your ${f.left} left` : ` · ${f.left - f.workingDays} left after`) : ''}</span>}
    </p>
  );
}

export const Coverage = ({ f }) => (
  <select value={f.coverage} onChange={(e) => f.setCoverage(e.target.value)} className={s.input} aria-label="Coverage plan">
    <option value="">Select an option</option>
    {COVERAGE.map((c) => <option key={c.key} value={c.key}>{c.label}</option>)}
  </select>
);

export const Reason = ({ f, rows = 4, className = s.input, placeholder = 'Provide additional context, e.g. travel plans or supporting details.' }) => (
  <textarea value={f.reason} onChange={(e) => f.setReason(e.target.value)} minLength={8} rows={rows} placeholder={placeholder} className={className} aria-label="Reason for approvers" />
);

export const Handover = ({ f, rows = 3 }) => (
  <textarea value={f.handoverNotes} onChange={(e) => f.setHandoverNotes(e.target.value)} rows={rows} placeholder="Pending tasks, client updates or handover details." className={s.input} aria-label="Handover notes" />
);

export function Allowance({ f }) {
  return (
    <div className={s.box}>
      <label className={s.check}>
        <input type="checkbox" checked={f.leaveAllowance} onChange={(e) => f.setLeaveAllowance(e.target.checked)} />
        <span><b>Request leave allowance</b><small>Tick this to have your leave allowance paid out for this leave.</small></span>
      </label>
      {f.leaveAllowance && (
        <Field label="Pay in month *" className={s.narrowField}>
          <select value={f.allowanceMonth} onChange={(e) => f.setAllowanceMonth(e.target.value)} className={s.input}>
            <option value="">Select a month</option>
            {f.months.map((m) => <option key={m.value} value={m.value}>{m.label}</option>)}
          </select>
        </Field>
      )}
    </div>
  );
}

export function Attach({ f }) {
  return (
    <div className={`${s.box} ${s.dashed}`}>
      <p className={s.attachTitle}><FilePlus2 aria-hidden="true" /><span><b>Supporting document (optional)</b><small>PDF, DOC, DOCX, TXT, JPG or PNG · max 10MB</small></span></p>
      <div className={s.attachRow}>
        <label className={s.ghost}><Upload aria-hidden="true" />{f.file ? 'Replace file' : 'Choose file'}<input type="file" hidden accept={ATTACHMENT_ACCEPT} onChange={f.onFile} /></label>
        {f.file && (
          <span className={s.file}>
            <span>{f.file.name}</span><small>({(f.file.size / 1024 / 1024).toFixed(1)} MB)</small>
            <button type="button" onClick={() => f.setFile(null)} aria-label="Remove file"><X aria-hidden="true" /></button>
          </span>
        )}
      </div>
    </div>
  );
}

export function Footer({ f, children, label = 'Submit request' }) {
  return (
    <div className={s.footer}>
      {f.error && <p className={s.error} role="alert">{f.error}</p>}
      {f.success && <p className={s.okMsg}>Request submitted!</p>}
      <div className={s.footerRow}>
        {children}
        {f.onCancel && <button type="button" onClick={f.onCancel} className={s.cancel}>Cancel</button>}
        <button type="submit" disabled={!f.isValid || f.isSubmitting} className={s.btn}>
          {f.isSubmitting ? <><Loader2 className={s.spin} aria-hidden="true" />Submitting…</> : <><CalendarDays aria-hidden="true" />{label}</>}
        </button>
      </div>
    </div>
  );
}
