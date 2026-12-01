import { TITLE } from './content';
import s from './type.module.css';

export default function Type() {
  return (
    <section className={s.section}>
      <h1 aria-label={TITLE}>
        {TITLE.split(' ').map((word, w) => (
          <span key={word} aria-hidden="true">
            {[...word].map((ch, i) => (
              <b key={i} style={{ '--i': i + w * 5 }}>{ch}</b>
            ))}
          </span>
        ))}
      </h1>
    </section>
  );
}
