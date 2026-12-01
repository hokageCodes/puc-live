'use client';

import { useRef } from 'react';
import { LINE } from './content';
import { Art } from './parts';
import { useProgress } from './useProgress';
import s from './triptych.module.css';

const PANELS = [0, 1, 2];

export default function Triptych() {
  const ref = useRef(null);
  useProgress(ref, { mode: 'enter' });
  return (
    <section ref={ref} className={s.section}>
      <h2>{LINE}</h2>
      <div className={s.panels}>
        {PANELS.map((i) => (
          <div key={i} style={{ '--i': i }}>
            {/* each panel shows its own third of one shared picture */}
            <b>
              <Art position="50% 45%" />
            </b>
          </div>
        ))}
      </div>
    </section>
  );
}
