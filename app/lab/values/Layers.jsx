import { TITLE, VALUES } from './content';
import s from './layers.module.css';

// Pure CSS: each sheet sticks, and the next one slides up over it.
export default function Layers() {
  return (
    <section className={s.section}>
      <h2 className={s.title}>{TITLE}</h2>
      <ol>
        {VALUES.map((v, i) => (
          <li key={v.title} className={s.sheet} style={{ '--i': i }}>
            <h3>{v.title}</h3>
            <p>{v.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
