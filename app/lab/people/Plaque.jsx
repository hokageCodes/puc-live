'use client';
import { BODY, TITLE } from './content';
import s from './plaque.module.css';

export default function Plaque() {
  const swing = (e) => { e.currentTarget.classList.remove(s.go); void e.currentTarget.offsetWidth; e.currentTarget.classList.add(s.go); };
  return (
    <section className={s.section}>
      <div className={`${s.sign} ${s.go}`} onPointerEnter={swing} onClick={swing}>
        <span className={s.chain} aria-hidden="true" />
        <div className={s.plate}>
          <h1>{TITLE}</h1>
          <i aria-hidden="true" />
          <p>{BODY}</p>
        </div>
      </div>
    </section>
  );
}
