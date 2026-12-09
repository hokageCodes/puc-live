'use client';

import { useRef } from 'react';

// On a phone the sheet can be dragged down by its top to close. Spread `grip` on the draggable parts, `panel` on the sheet.
export default function useSheetDrag(onClose) {
  const panel = useRef(null);
  const drag = useRef(null);

  const grip = {
    onPointerDown: (e) => {
      if (!window.matchMedia('(max-width: 640px)').matches || e.target.closest('button')) return;
      drag.current = { y: e.clientY, dy: 0 };
      e.currentTarget.setPointerCapture(e.pointerId);
      panel.current.style.transition = 'none';
    },
    onPointerMove: (e) => {
      if (!drag.current) return;
      drag.current.dy = Math.max(e.clientY - drag.current.y, 0);
      panel.current.style.transform = `translateY(${drag.current.dy}px)`;
    },
    onPointerUp: () => {
      if (!drag.current) return;
      const { dy } = drag.current;
      drag.current = null;
      if (dy > 110) { onClose?.(); return; }
      panel.current.style.transition = 'transform .25s ease-out';
      panel.current.style.transform = '';
    },
  };
  grip.onPointerCancel = grip.onPointerUp;
  return { panel, grip };
}
