'use client';

import { useState } from 'react';
import { EVENTS } from './content';
import s from './route.module.css';

// Cities placed by their real coordinates: x from longitude, y from latitude.
const at = (lon, lat) => ({ x: 40 + ((lon - 3) / 5.6) * 400, y: 30 + ((11 - lat) / 6.4) * 340 });
const CITIES = {
  Kaduna: at(7.44, 10.52),
  Lagos: at(3.39, 6.45),
  Abuja: at(7.49, 9.06),
  Uyo: at(7.93, 5.04),
};
// Which cities each milestone involves, and which are on the map by then.
const STEPS = [
  { show: ['Kaduna'], lit: ['Kaduna'], paths: [] },
  { show: ['Kaduna', 'Lagos'], lit: ['Lagos'], paths: [['Kaduna', 'Lagos']] },
  { show: ['Kaduna', 'Lagos'], lit: ['Lagos'], paths: [['Kaduna', 'Lagos']] },
  { show: ['Kaduna', 'Lagos', 'Abuja', 'Uyo'], lit: ['Abuja', 'Uyo'], paths: [['Kaduna', 'Lagos'], ['Lagos', 'Abuja'], ['Lagos', 'Uyo']] },
];

export default function Route() {
  const [active, setActive] = useState(0);
  const step = STEPS[active];
  return (
    <section className={s.section}>
      <h2>Our Journey</h2>
      <div className={s.layout}>
        <svg viewBox="0 0 480 400" role="img" aria-label={`Cities: ${step.show.join(', ')}`}>
          {STEPS[3].paths.map(([a, b]) => {
            const on = step.paths.some(([x, y]) => x === a && y === b);
            return <line key={a + b} x1={CITIES[a].x} y1={CITIES[a].y} x2={CITIES[b].x} y2={CITIES[b].y} pathLength="1" data-on={on} />;
          })}
          {Object.entries(CITIES).map(([name, p]) => (
            <g key={name} data-on={step.show.includes(name)} data-lit={step.lit.includes(name)}>
              <circle cx={p.x} cy={p.y} r="9" />
              <circle cx={p.x} cy={p.y} r="22" className={s.halo} />
              <text x={p.x} y={p.y - 30} textAnchor="middle">{name}</text>
            </g>
          ))}
        </svg>
        <ol>
          {EVENTS.map((e, i) => (
            <li key={e.year} data-on={active === i}>
              <button type="button" aria-expanded={active === i} onClick={() => setActive(i)}>{e.year}</button>
              <p>{e.event}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
