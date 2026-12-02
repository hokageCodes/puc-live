import { BODY, TITLE } from './content';
import s from './crowd.module.css';

// Heights and shades vary; the middle figure is the tallest and darkest.
const HEIGHTS = [58, 74, 64, 82, 70, 92, 100, 88, 72, 84, 62, 78, 66, 56];

export default function Crowd() {
  return (
    <section className={s.section}>
      <div className={s.words}><h1>{TITLE}</h1><p>{BODY}</p></div>
      <ul aria-hidden="true">
        {HEIGHTS.map((h, i) => (
          <li key={i} style={{ '--h': `${h}%`, '--i': i, '--tone': `${0.28 + (h - 56) / 44 * 0.72}` }}><span /></li>
        ))}
      </ul>
    </section>
  );
}
