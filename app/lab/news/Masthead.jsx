import { TEXT, TITLE } from './content';
import s from './masthead.module.css';

// A newspaper nameplate: the title between ruled lines, the subtitle set like a standfirst.
export default function Masthead() {
  return (
    <section className={s.section}>
      <div className={s.plate}>
        <i className={s.rule} aria-hidden="true" />
        <h1>{TITLE}</h1>
        <i className={s.rule} aria-hidden="true" />
        <p>{TEXT}</p>
      </div>
    </section>
  );
}
