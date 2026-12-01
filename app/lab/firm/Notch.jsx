import { EVENTS } from './content';
import s from './notch.module.css';

export default function Notch() {
  return (
    <section className={s.section}>
      <h2>Our Journey</h2>
      <ol>
        {EVENTS.map((e) => (
          <li key={e.year}>
            <h3>{e.year}</h3>
            <p>{e.event}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
