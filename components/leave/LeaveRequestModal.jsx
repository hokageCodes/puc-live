'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { GitBranch, X } from 'lucide-react';
import ChainPopup from './request/ChainPopup';
import { useLeaveAuth } from './LeaveAuthContext';
import useRequestForm from './request/useRequestForm';
import useSheetDrag from './request/useSheetDrag';
import RequestForm from './request/RequestForm';
import s from './request/request.module.css';

// The form lives here, so closing the modal clears it. On a phone the sheet can be dragged down by its top to close.
function Body({ onClose, onCreated, onChain }) {
  const f = useRequestForm({ onSuccess: onCreated, onCancel: onClose });
  const { panel, grip } = useSheetDrag(onClose);

  return (
    <div className={s.overlay} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose?.(); }}>
      <div ref={panel} role="dialog" aria-modal="true" aria-label="New leave request" className={s.panel}>
        <div className={s.grab} aria-hidden="true" {...grip}><i /></div>
        <div className={s.head} {...grip}>
          <div>
            <p className={s.eyebrow}>New leave request</p>
            <h2 className={s.title}>Book time off</h2>
          </div>
          <div className={s.headBtns}>
            <button type="button" onClick={onChain} className={s.pill}><GitBranch aria-hidden="true" />View chain</button>
            <button type="button" onClick={onClose} aria-label="Close" className={s.x}><X aria-hidden="true" /></button>
          </div>
        </div>
        <div className={s.body}><RequestForm f={f} /></div>
      </div>
    </div>
  );
}

/**
 * Modal hosting the new leave request. "View chain" opens the approval chain in a small modal above.
 * Props: open, onClose(), onCreated(createdRequest?)
 */
export default function LeaveRequestModal({ open, onClose, onCreated }) {
  const { user } = useLeaveAuth();
  const [showChain, setShowChain] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      // Esc closes the chain first, then the form.
      setShowChain((c) => {
        if (c) return false;
        onClose?.();
        return c;
      });
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  useEffect(() => { if (!open) setShowChain(false); }, [open]);

  if (!open || typeof document === 'undefined') return null;

  // Rendered at document.body so no ancestor's overflow or stacking context can trap the overlay.
  return createPortal(
    <>
      <Body onClose={onClose} onCreated={onCreated} onChain={() => setShowChain(true)} />
      {showChain && <ChainPopup user={user} onClose={() => setShowChain(false)} />}
    </>,
    document.body
  );
}
