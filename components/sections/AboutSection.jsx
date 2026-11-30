'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import s from './AboutSection.module.css';

const LEAD = 'Pioneering legal excellence through innovation, integrity, and unwavering commitment to justice.';
const STATS = [
  { number: '35+', text: 'Years Experience' },
  { number: '500+', text: 'Cases Won' },
  { number: '100%', text: 'Client Satisfaction' },
];

// The pinned effect needs room; smaller or shorter screens get the plain layout.
const ROOMY = '(prefers-reduced-motion: no-preference) and (min-width: 900px) and (min-height: 600px)';
const HEADER = 73; // height of the solid navigation bar

export default function AboutSection() {
  const stage = useRef(null);

  // Writes scroll progress (0 to 1) as --p without re-rendering. data-live is only
  // set when the effect applies, so the text is fully visible in every other case.
  useEffect(() => {
    const el = stage.current;
    const roomy = window.matchMedia(ROOMY);
    let frame = 0;

    const write = () => {
      frame = 0;
      if (!roomy.matches) return;
      const box = el.getBoundingClientRect();
      const p = (HEADER - box.top) / (box.height - (window.innerHeight - HEADER));
      el.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(4));
    };
    const queue = () => {
      frame ||= requestAnimationFrame(write);
    };
    const toggle = () => {
      el.toggleAttribute('data-live', roomy.matches);
      if (!roomy.matches) el.style.removeProperty('--p');
      write();
    };

    toggle();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    roomy.addEventListener('change', toggle);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      roomy.removeEventListener('change', toggle);
    };
  }, []);

  // Tabbing to the button scrolls to where it is visible.
  const reveal = () => {
    if (!stage.current.hasAttribute('data-live')) return;
    // Next frame, so this wins over the browser's own scroll-to-focused-element.
    requestAnimationFrame(() => {
      const bottom = stage.current.getBoundingClientRect().bottom + window.scrollY;
      window.scrollTo({ top: bottom - window.innerHeight, behavior: 'instant' });
    });
  };

  return (
    <section ref={stage} className={s.stage} aria-labelledby="about-title">
      <div className={s.pin}>
        <div className={s.statement}>
          <h2 id="about-title">About Us</h2>
          <p>{LEAD}</p>
        </div>
        <div className={s.detail}>
          <p className={s.first}>
            At Paul Usoro &amp; Co, we merge traditional legal expertise with cutting-edge approaches to deliver unparalleled service. Our forward-thinking methodology ensures that every client receives innovative solutions tailored to the complexities of modern legal challenges.
          </p>
          <p className={s.second}>
            With decades of combined experience and a reputation built on excellence, we stand at the forefront of legal practice, consistently pushing boundaries and setting new standards in the industry.
          </p>
          <div className={s.proof}>
            <dl className={s.stats}>
              {STATS.map((x) => (
                <div key={x.text}>
                  <dt>{x.text}</dt>
                  <dd>{x.number}</dd>
                </div>
              ))}
            </dl>
            <div>
              <Link href="/firm" className={s.cta} onFocus={reveal}>
                About The Firm <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
