import { BODY, TITLE } from './content';
import s from './ink.module.css';

export default function Ink() {
  return (
    <section className={s.section}>
      <h1 className={s.sr}>{TITLE}</h1>
      <svg viewBox="0 0 1000 230" aria-hidden="true">
        <text x="500" y="178" textAnchor="middle" textLength="940" lengthAdjust="spacingAndGlyphs">{TITLE}</text>
      </svg>
      <p>{BODY}</p>
    </section>
  );
}
