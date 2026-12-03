import { TEXT, TITLE } from './content';
import s from './ticker.module.css';

// A news ticker: the subtitle runs slowly along a green band beneath the title.
export default function Ticker() {
  return (
    <section className={s.section}>
      <h1>{TITLE}</h1>
      <p className={s.sr}>{TEXT}</p>
      <div className={s.band} aria-hidden="true">
        <div className={s.track}>
          {Array.from({ length: 8 }, (_, i) => <span key={i}>{TEXT}<em>◆</em></span>)}
        </div>
      </div>
    </section>
  );
}
