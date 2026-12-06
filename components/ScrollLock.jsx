'use client';

import { useEffect } from 'react';

// Stops the page behind from scrolling while any modal, dialog or full-screen overlay is open.
// It watches the page for them, so every modal (now and in future) is covered without each one
// needing its own code. Add data-no-scroll-lock to an overlay that should not lock the page.
const CANDIDATES = '[role="dialog"], [aria-modal="true"], dialog[open], .fixed.inset-0';

const coversScreen = (el) => {
  if (el.closest('[data-no-scroll-lock]')) return false;
  const cs = getComputedStyle(el);
  if (cs.position !== 'fixed' || cs.display === 'none' || cs.visibility === 'hidden') return false;
  if (cs.pointerEvents === 'none' || Number(cs.opacity) < 0.05) return false;
  const r = el.getBoundingClientRect();
  const w = Math.min(r.right, window.innerWidth) - Math.max(r.left, 0);
  const h = Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0);
  return w >= window.innerWidth * 0.8 && h >= window.innerHeight * 0.8;
};

export default function ScrollLock() {
  useEffect(() => {
    const body = document.body;
    const html = document.documentElement;
    let saved = null;
    let frame = 0;

    const lock = () => {
      if (saved) return;
      const y = window.scrollY;
      const gutter = window.innerWidth - html.clientWidth;
      const s = body.style;
      saved = { y, position: s.position, top: s.top, left: s.left, right: s.right, width: s.width, paddingRight: s.paddingRight };
      s.position = 'fixed';
      s.top = `-${y}px`;
      s.left = '0';
      s.right = '0';
      s.width = '100%';
      if (gutter > 0) s.paddingRight = `${gutter}px`;
      html.setAttribute('data-scroll-locked', '');
    };

    const unlock = () => {
      if (!saved) return;
      const s = body.style;
      const { y, ...rest } = saved;
      s.position = rest.position;
      s.top = rest.top;
      s.left = rest.left;
      s.right = rest.right;
      s.width = rest.width;
      s.paddingRight = rest.paddingRight;
      html.removeAttribute('data-scroll-locked');
      saved = null;
      window.scrollTo({ top: y, behavior: 'instant' });
    };

    const check = () => {
      frame = 0;
      const open = [...document.querySelectorAll(CANDIDATES)].some(coversScreen);
      if (open) lock(); else unlock();
    };
    // An overlay that fades in is still invisible on the first check, so look again as it settles.
    let settle = 0;
    const queue = () => {
      frame ||= requestAnimationFrame(check);
      clearTimeout(settle);
      settle = setTimeout(check, 450);
    };

    const observer = new MutationObserver(queue);
    observer.observe(body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'style', 'open', 'hidden', 'aria-hidden', 'role'] });
    window.addEventListener('resize', queue);
    document.addEventListener('animationend', queue, true);
    document.addEventListener('transitionend', queue, true);
    queue();
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', queue);
      document.removeEventListener('animationend', queue, true);
      document.removeEventListener('transitionend', queue, true);
      cancelAnimationFrame(frame);
      clearTimeout(settle);
      unlock();
    };
  }, []);

  return null;
}
