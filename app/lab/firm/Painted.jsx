import { LINE } from './content';
import s from './painted.module.css';

export default function Painted() {
  return (
    <section className={s.section}>
      <h2>{LINE}</h2>
    </section>
  );
}
