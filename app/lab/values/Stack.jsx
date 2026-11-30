import { VALUES } from './content';
import { Head, Icon } from './parts';
import c from './cards.module.css';
import s from './stack.module.css';

export default function Stack() {
  return (
    <section className={c.section}>
      <Head />
      <ol className={s.list}>
        {VALUES.map((v, i) => (
          <li key={v.title} className={s.card} style={{ '--i': i }}>
            <Icon index={i} className={s.art} />
            <div>
              <h3>{v.title}</h3>
              <p>{v.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
