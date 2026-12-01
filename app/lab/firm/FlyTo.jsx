'use client';

import { useEffect, useRef, useState } from 'react';
import Map, { at } from './Map';
import { OFFICES } from './content';
import { Details, Head } from './parts';
import c from './shared.module.css';
import s from './flyto.module.css';

export default function FlyTo() {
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

  const o = OFFICES[active];
  return (
    <section ref={root} className={s.section}>
      <Head />
      <div className={s.layout}>
        {/* The map glides to whichever office is being read. */}
        <div className={s.view}>
          <div className={s.camera} style={{ '--x': o.x, '--y': o.y }}>
            <Map>
              {OFFICES.map((x, i) => (
                <span key={x.city} className={c.dot} style={at(x)} data-on={active === i}><span className={c.label}>{x.city}</span></span>
              ))}
            </Map>
          </div>
        </div>
        <ol>
          {OFFICES.map((x, i) => (
            <li key={x.city} data-i={i}>
              <div className={c.card}><Details office={x} /></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
