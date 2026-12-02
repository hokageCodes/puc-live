import Image from 'next/image';
import { AREAS } from './content';
import s from './stack.module.css';

export default function Stack() {
  return (
    <section className={s.section}>
      <ol>
        {AREAS.map((a, i) => (
          <li key={a.id} id={a.id} style={{ '--i': i % 4 }} data-alt={i % 2}>
            <span className={s.photo}><Image src={a.image} alt={a.title} fill sizes="(min-width: 900px) 520px, 94vw" /></span>
            <div><small>{a.n}</small><h2>{a.title}</h2><p>{a.text}</p></div>
          </li>
        ))}
      </ol>
    </section>
  );
}
