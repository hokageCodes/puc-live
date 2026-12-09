'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Loader2, X } from 'lucide-react';
import useSheetDrag from '../request/useSheetDrag';
import r from '../request/request.module.css';

// Asks for the decision's note (required when rejecting) instead of a browser prompt. Slides up on a phone.
export default function DecisionSheet({ a }) {
  const { sheet, busy, closeSheet, confirm } = a;
  const [text, setText] = useState('');
  const { panel, grip } = useSheetDrag(closeSheet);

  useEffect(() => {
    if (!sheet) return undefined;
    setText('');
    const onKey = (e) => { if (e.key === 'Escape') closeSheet(); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sheet]);

  if (!sheet || typeof document === 'undefined') return null;
  const { row, action } = sheet;
  const needs = action.needsText;
  const ok = !needs || text.trim().length > 0;
  const label = needs ? (action.key === 'reject' ? 'Reason for rejecting *' : 'Reason *') : 'Note (optional)';

  return createPortal(
    <div className={r.overlay} style={{ zIndex: 80 }} onMouseDown={(e) => { if (e.target === e.currentTarget) closeSheet(); }}>
      <div ref={panel} role="dialog" aria-modal="true" aria-label={action.verb} className={r.panel} style={{ maxWidth: 520 }}>
        <div className={r.grab} aria-hidden="true" {...grip}><i /></div>
        <div className={r.head} {...grip}>
          <div>
            <p className={r.eyebrow}>{row.type} · {row.name}</p>
            <h2 className={r.title}>{action.verb}?</h2>
          </div>
          <button type="button" onClick={closeSheet} aria-label="Close" className={r.x}><X aria-hidden="true" /></button>
        </div>
        <form className={r.body} onSubmit={(e) => { e.preventDefault(); if (ok) confirm(text); }}>
          <div className={r.form}>
            <p className={r.chainLede} style={{ margin: 0 }}>{row.dates} · {row.days} working {row.days === 1 ? 'day' : 'days'}</p>
            <label className={r.field}>
              <span className={r.label}>{label}</span>
              <textarea className={r.input} rows={3} value={text} autoFocus onChange={(e) => setText(e.target.value)}
                placeholder={needs ? 'Tell them why, so they can plan.' : 'Add a note for the staff member, if you like.'} />
            </label>
            <div className={r.footer}>
              <div className={r.footerRow}>
                <button type="button" onClick={closeSheet} className={r.cancel}>Cancel</button>
                <button type="submit" disabled={!ok || busy} className={`${r.btn} ${action.tone === 'danger' || action.key === 'reject' ? r.btnDanger : ''}`}>
                  {busy ? <><Loader2 className={r.spin} aria-hidden="true" />Working…</> : action.label}
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}
