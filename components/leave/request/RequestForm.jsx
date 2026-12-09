'use client';

import { Allowance, Attach, Coverage, Days, Field, Footer, Handover, Reason, TypeSelect } from './fields';
import s from './request.module.css';

// The new leave request, on one page: type and coverage, dates, reason, handover, then allowance and a document.
export default function RequestForm({ f }) {
  return (
    <form className={s.form} onSubmit={f.submit}>
      <div className={s.pair}>
        <Field label="Leave type *" hint={f.selected?.desc}><TypeSelect f={f} /></Field>
        <Field label="Coverage plan"><Coverage f={f} /></Field>
        <Field label="Start date *"><input type="date" value={f.startDate} onChange={(e) => f.setStartDate(e.target.value)} className={s.input} /></Field>
        <Field label="End date *"><input type="date" value={f.endDate} min={f.startDate || undefined} onChange={(e) => f.setEndDate(e.target.value)} className={s.input} /></Field>
      </div>
      <Days f={f} />
      <Field label="Reason / notes for approvers *"><Reason f={f} /></Field>
      <Field label="Handover notes"><Handover f={f} /></Field>
      <div className={s.pair}><Allowance f={f} /><Attach f={f} /></div>
      <Footer f={f} />
    </form>
  );
}
