import { useEffect } from 'react';

const HEADER = 73;
const clamp = (n) => Math.min(1, Math.max(0, n));

/*
 * Writes scroll progress to the element as --p. data-live is only set when the
 * effect applies, so without it every layout is a plain, fully visible list.
 * "pin": through a tall pinned section. "enter": as the element rises into view.
 */
export function useProgress(ref, { mode = 'pin', query = '', onChange } = {}) {
  useEffect(() => {
    const el = ref.current;
    const media = window.matchMedia(['(prefers-reduced-motion: no-preference)', query].filter(Boolean).join(' and '));
    let frame = 0;
    const write = () => {
      frame = 0;
      if (!media.matches) return;
      const box = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = clamp(mode === 'pin' ? (HEADER - box.top) / (box.height - (vh - HEADER)) : mode === 'pass' ? (vh - box.top) / (vh + box.height) : (vh - box.top) / (vh * 0.7));
      el.style.setProperty('--p', p.toFixed(4));
      onChange?.(p);
    };
    const queue = () => {
      frame ||= requestAnimationFrame(write);
    };
    const toggle = () => {
      el.toggleAttribute('data-live', media.matches);
      if (!media.matches) el.style.removeProperty('--p');
      write();
    };
    toggle();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    media.addEventListener('change', toggle);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      media.removeEventListener('change', toggle);
    };
  }, [ref, mode, query, onChange]);
}
