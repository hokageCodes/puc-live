import Map, { at } from './Map';
import { OFFICES } from './content';
import { Details, Head } from './parts';
import c from './shared.module.css';
import s from './atlas.module.css';

export default function Atlas() {
  return (
    <section className={c.section}>
      <Head />
      <div className={s.stage}>
        <Map className={s.map}>
          {OFFICES.map((o) => (
            <span key={o.city} className={c.dot} style={at(o)}><span className={c.label}>{o.city}</span></span>
          ))}
        </Map>
        <ul>
          {OFFICES.map((o) => (
            <li key={o.city} className={`${c.card} ${s[o.city]}`}>
              <Details office={o} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
