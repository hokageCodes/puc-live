'use client';

import { useEffect, useRef, useState } from 'react';
import s from './Journey.module.css';

const EVENTS = [
  {
    "year": "1990",
    "event": "PUC was founded in Kaduna, Nigeria, to provide comprehensive legal services, including litigation and transactions."
  },
  {
    "year": "1993",
    "event": "Recognizing Lagos as Nigeria's commercial hub, PUC moved its head office to Lagos Island while keeping the Kaduna office as a branch."
  },
  {
    "year": "1997",
    "event": "The head office is strategically located in Victoria Island, serving clients in sectors such as Banking, Oil and Gas, Communications, and Maritime."
  },
  {
    "year": "2004",
    "event": "PUC expanded its network with branch offices in Abuja and Uyo, enhancing its capacity to serve diverse clients across Nigeria."
  }
];

export default function Journey() {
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
    <div ref={root} className={s.section}>
      <h2>Our Journey</h2>
      <div className={s.layout}>
        {/* A solid, standing year that rolls like a counter. */}
        <div className={s.counter} aria-hidden="true">
          <div style={{ '--a': active }}>
            {EVENTS.map((e) => <span key={e.year}>{e.year}</span>)}
          </div>
        </div>
        <ol>
          {EVENTS.map((e, i) => (
            <li key={e.year} data-i={i} data-on={active === i}>
              <div className={s.card}>
                <h3>{e.year}</h3>
                <p>{e.event}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
