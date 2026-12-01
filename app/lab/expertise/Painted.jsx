import { TITLE } from './content';
import s from './painted.module.css';

export default function Painted() {
  return (
    <section className={s.section}>
      <h1>{TITLE}</h1>
    </section>
  );
}
