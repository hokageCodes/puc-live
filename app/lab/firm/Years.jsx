'use client';

import { useEffect, useRef, useState } from 'react';
import { EVENTS } from './content';
import s from './years.module.css';

export default function Years() {
  const root = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number(e.target.dataset.i))),
      { rootMargin: '-48% 0px -48% 0px' }
    );
    root.current.querySelectorAll('[data-i]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={root} className={s.section}>
      <h2>Our Journey</h2>
      <div className={s.layout}>
        {/* The giant year rolls like a counter as each event reaches the middle. */}
        <div className={s.counter} aria-hidden="true">
          <div style={{ '--a': active }}>
            {EVENTS.map((e) => <span key={e.year}>{e.year}</span>)}
          </div>
        </div>
        <ol>
          {EVENTS.map((e, i) => (
            <li key={e.year} data-i={i} data-on={active === i}>
              <h3>{e.year}</h3>
              <p>{e.event}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
