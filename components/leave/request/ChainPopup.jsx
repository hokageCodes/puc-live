'use client';

import { X } from 'lucide-react';
import { buildReportingChain } from '../ApprovalChainCard';
import s from './request.module.css';

// The approval steps in order, with the line under them. Used in the popup and on the dedicated page.
export function ChainList({ user }) {
  const chain = buildReportingChain(user);
  return (
    <>
      <ol className={s.chainList}>
        {chain.map((step) => (
          <li key={step.id}>
            <span className={s.chainMark} aria-hidden="true">{step.order}</span>
            <span className={s.chainText}>
              <small>{step.label}</small>
              <b>{step.name}</b>
              <em>{step.meta}</em>
            </span>
          </li>
        ))}
      </ol>
      <p className={s.chainNote}>{chain.length > 1 ? 'Each step is notified once the one before it is approved.' : 'One approval completes your request.'}</p>
    </>
  );
}

// Who approves the request, in order. Sits above the new-request sheet.
export default function ChainPopup({ user, onClose }) {
  return (
    <div className={`${s.overlay} ${s.chainOverlay}`} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose?.(); }}>
      <div role="dialog" aria-modal="true" aria-label="Approval chain" className={`${s.panel} ${s.chainPanel}`}>
        <div className={s.grab} aria-hidden="true"><i /></div>
        <div className={s.head}>
          <div>
            <p className={s.eyebrow}>Who approves</p>
            <h2 className={s.title}>Approval chain</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className={s.x}><X aria-hidden="true" /></button>
        </div>
        <div className={s.body}>
          <p className={s.chainLede}>Your request moves through each stage automatically once the one before it is approved.</p>
          <ChainList user={user} />
          <div className={s.footerRow}><button type="button" onClick={onClose} className={s.btn}>Got it</button></div>
        </div>
      </div>
    </div>
  );
}
