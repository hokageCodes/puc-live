'use client';

import { useState } from 'react';
import Map, { at } from './Map';
import { OFFICES } from './content';
import { Details, Head } from './parts';
import c from './shared.module.css';
import s from './pins.module.css';

export default function Pins() {
  const [active, setActive] = useState(0);
  return (
    <section className={c.section}>
      <Head />
      <div className={s.layout}>
        <div className={s.board}>
          <Map className={s.map}>
            {OFFICES.map((o, i) => (
              <button key={o.city} type="button" className={s.pin} style={at(o)} aria-pressed={active === i} onClick={() => setActive(i)} onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}>
                <i />
                <span>{o.city}</span>
              </button>
            ))}
          </Map>
        </div>
        <div className={s.cards} aria-live="polite">
          {OFFICES.map((o, i) => (
            <div key={o.city} className={c.card} data-on={active === i}>
              <Details office={o} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
