import { ITEMS } from './content';
import { Library } from './parts';
import s from './notch.module.css';

export default function Notch() {
  return (
    <section className={s.section}>
      <div className={s.frame}>
        <div className={s.photo}><Library /></div>
        {ITEMS.map((x, i) => (
          <div key={x.title} className={`${s.tab} ${i ? s.right : s.left}`}>
            <h2>{x.title}</h2>
            <p>{x.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
