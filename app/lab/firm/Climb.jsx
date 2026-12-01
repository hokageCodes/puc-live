'use client';

import { useEffect, useRef, useState } from 'react';
import { EVENTS } from './content';
import RouteBand from './RouteBand';
import { useProgress } from './useProgress';
import s from './climb.module.css';

const STEP = 72; // how much higher each card stands than the one before

// A smooth curve through the points (Catmull-Rom written as cubic Béziers).
function curve(points) {
  return points.reduce((d, [x, y], i) => {
    if (!i) return `M${x},${y}`;
    const p0 = points[i - 2] || points[i - 1];
    const p1 = points[i - 1];
    const p3 = points[i + 1] || [x, y];
    return `${d} C${p1[0] + (x - p0[0]) / 7},${p1[1] + (y - p0[1]) / 7} ${x - (p3[0] - p1[0]) / 7},${y - (p3[1] - p1[1]) / 7} ${x},${y}`;
  }, '');
}

export default function Climb() {
  const ref = useRef(null);
  const stairs = useRef(null);
  const [arrow, setArrow] = useState(null);
  useProgress(ref, { mode: 'enter' });

  // The arrow is drawn from the cards' real positions, so it never crosses them.
  useEffect(() => {
    const box = stairs.current;
    const draw = () => {
      if (!window.matchMedia('(min-width: 900px)').matches) return setArrow(null);
      const W = box.clientWidth;
      const H = box.clientHeight;
      const cards = [...box.querySelectorAll('li')];
      const bottom = (el) => el.offsetTop + el.offsetHeight;
      const mid = (el) => el.offsetLeft + el.offsetWidth / 2;
      const under = STEP / 2 + 34;
      const last = cards[cards.length - 1];
      const end = [W - 36, 34];
      setArrow({
        W,
        H,
        end,
        d: curve([
          [0, H - 14],
          ...cards.map((c) => [mid(c), bottom(c) + under]),
          [last.offsetLeft + last.offsetWidth + 8, bottom(last) + 30],
          [W - 36, bottom(last) - 70],
          end, // finishes inside the arrowhead
        ]),
      });
    };
    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section ref={ref} className={s.section}>
        <h2>Our Journey</h2>
        <div ref={stairs} className={s.stairs} style={{ '--step': `${STEP}px` }}>
          {arrow && (
            <svg className={s.arrow} width={arrow.W} height={arrow.H} viewBox={`0 0 ${arrow.W} ${arrow.H}`} aria-hidden="true">
              {/* a darker copy underneath gives the arrow thickness */}
              {[
                { key: 'depth', className: s.depth, dx: 5, dy: 7 },
                { key: 'face', className: s.face, dx: 0, dy: 0 },
              ].map((layer) => (
                <g key={layer.key} className={layer.className} transform={`translate(${layer.dx} ${layer.dy})`}>
                  <path d={arrow.d} pathLength="1" />
                  <polygon points={`${arrow.end[0]},0 ${arrow.end[0] + 32},42 ${arrow.end[0] - 32},42`} />
                </g>
              ))}
            </svg>
          )}
          <ol>
            {EVENTS.map((e, i) => (
              <li key={e.year} style={{ '--i': i }}>
                <h3>{e.year}</h3>
                <p>{e.event}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <RouteBand />
    </>
  );
}
