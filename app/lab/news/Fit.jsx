import { TEXT, TITLE } from './content';
import s from './fit.module.css';

// One colossal word, bleeding off the bottom of a green slab.
export default function Fit() {
  const [a, b] = TITLE.split(' ');
  return (
    <section className={s.section}>
      <p>{TEXT}</p>
      <h1><span>{a}</span> <b>{b}</b></h1>
    </section>
  );
}
