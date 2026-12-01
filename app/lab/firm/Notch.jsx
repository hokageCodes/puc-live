import Image from 'next/image';
import { OFFICES } from './content';
import { Details, Head } from './parts';
import c from './shared.module.css';
import s from './notch.module.css';

export default function Notch() {
  return (
    <section className={c.section}>
      <Head />
      <ul className={s.grid}>
        {OFFICES.map((o) => (
          <li key={o.city}>
            <div className={s.photo}>
              <Image src={o.image} alt={`Location at ${o.name}`} fill sizes="(min-width: 900px) 380px, 92vw" />
              <h3 className={s.tab}>{o.name}</h3>
            </div>
            <div className={s.text}><Details office={o} photo={false} title={false} /></div>
          </li>
        ))}
      </ul>
    </section>
  );
}
