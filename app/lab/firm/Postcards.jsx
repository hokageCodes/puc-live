import Map from './Map';
import { OFFICES } from './content';
import { Details, Head } from './parts';
import c from './shared.module.css';
import s from './postcards.module.css';

export default function Postcards() {
  return (
    <section className={`${c.section} ${s.section}`}>
      <div className={s.backdrop}><Map /></div>
      <Head />
      <ul className={s.row}>
        {OFFICES.map((o) => (
          <li key={o.city}>
            <div className={s.card}>
              <span className={s.tape} />
              <Details office={o} />
              {/* a small sketched stamp marking where this office is */}
              <span className={s.stamp} aria-hidden="true">
                <Map><i style={{ left: `${o.x}%`, top: `${o.y}%` }} /></Map>
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
