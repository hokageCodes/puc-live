import Map, { at } from './Map';
import { OFFICES } from './content';
import { Details, Head } from './parts';
import c from './shared.module.css';
import s from './relief.module.css';

export default function Relief() {
  return (
    <section className={c.section}>
      <Head />
      <div className={s.scene}>
        <div className={s.slab}>
          {/* stacked copies below give the country thickness */}
          {[4, 3, 2, 1].map((z) => (
            <div key={z} className={s.under} style={{ '--z': z }} aria-hidden="true"><Map /></div>
          ))}
          <Map className={s.top}>
            {OFFICES.map((o) => (
              <span key={o.city} className={s.pin} style={at(o)}>
                <b>{o.city}</b>
              </span>
            ))}
          </Map>
        </div>
      </div>
      <ul className={s.cards}>
        {OFFICES.map((o) => (
          <li key={o.city} className={c.card}><Details office={o} /></li>
        ))}
      </ul>
    </section>
  );
}
