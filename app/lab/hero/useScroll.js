import { useEffect } from 'react';

// Writes how far the hero has been scrolled (0 to 1) as --p. Off for reduced motion.
export function useScroll(ref) {
  useEffect(() => {
    const el = ref.current;
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    let frame = 0;
    const write = () => {
      frame = 0;
      if (!motion.matches) return;
      const travel = el.offsetHeight - window.innerHeight;
      const p = (-el.getBoundingClientRect().top) / (travel > 0 ? travel : el.offsetHeight);
      el.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(4));
    };
    const queue = () => {
      frame ||= requestAnimationFrame(write);
    };
    el.toggleAttribute('data-live', motion.matches);
    write();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, [ref]);
}
