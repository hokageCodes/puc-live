import { LINE } from './content';
import { Art } from './parts';
import s from './notch.module.css';

export default function Notch() {
  return (
    <section className={s.section}>
      <div className={s.frame}>
        <div className={s.photo}><Art position="50% 38%" /></div>
        <h2 className={s.tab}>{LINE}</h2>
      </div>
    </section>
  );
}
