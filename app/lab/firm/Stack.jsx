import Image from 'next/image';
import { OFFICES } from './content';
import { Details, Head } from './parts';
import c from './shared.module.css';
import s from './stack.module.css';

export default function Stack() {
  return (
    <section className={c.section} style={{ overflow: 'visible' }}>
      <Head />
      <ol className={s.stack}>
        {OFFICES.map((o, i) => (
          <li key={o.city} style={{ '--i': i }}>
            <div className={s.photo}>
              <Image src={o.image} alt={`Location at ${o.name}`} fill sizes="(min-width: 900px) 660px, 94vw" />
            </div>
            <div className={s.text}><Details office={o} photo={false} /></div>
          </li>
        ))}
      </ol>
    </section>
  );
}
