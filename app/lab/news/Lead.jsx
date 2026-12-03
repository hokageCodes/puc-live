import { TEXT, TITLE } from './content';
import s from './lead.module.css';

// The sentence is the headline. The title is the small label above it.
export default function Lead() {
  return (
    <section className={s.section}>
      <h1>{TITLE}</h1>
      <p>{TEXT}</p>
    </section>
  );
}
