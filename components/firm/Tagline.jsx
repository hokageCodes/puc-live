'use client';

import Image from 'next/image';
import s from './Tagline.module.css';

// The painting hangs as a framed work that turns a little towards the pointer.
const lean = (e) => {
  if (e.pointerType !== 'mouse') return;
  const box = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - box.left) / box.width - 0.5;
  const y = (e.clientY - box.top) / box.height - 0.5;
  e.currentTarget.style.setProperty('--ry', `${(x * 18).toFixed(2)}deg`);
  e.currentTarget.style.setProperty('--rx', `${(-y * 10).toFixed(2)}deg`);
};

const rest = (e) => {
  e.currentTarget.style.removeProperty('--rx');
  e.currentTarget.style.removeProperty('--ry');
};

export default function Tagline() {
  return (
    <div className={s.section} onPointerMove={lean} onPointerLeave={rest}>
      <h2>A law firm built on trust, expertise, and results.</h2>
      <div className={s.wall}>
        <div className={s.frame}>
          <div className={s.canvas}>
            <Image
              src="/assets/img/Contact3.webp"
              alt="Painting of four hands in different colours reaching towards one another"
              fill
              sizes="(min-width: 900px) 440px, 85vw"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
