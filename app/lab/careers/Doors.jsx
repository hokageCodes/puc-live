import Link from 'next/link';
import { BODY, LINK, PHOTO, TITLE } from './content';
import s from './doors.module.css';

export default function Doors() {
  return (
    <section className={s.section}>
      <div className={s.room}>
        <img src={PHOTO} alt="" className={s.photo} fetchPriority="high" />
        <div className={s.copy}>
          <h1>{TITLE}</h1>
          <p>{BODY}</p>
          <Link href={LINK.href}>{LINK.label} <span aria-hidden="true">→</span></Link>
        </div>
      </div>
      <i className={`${s.door} ${s.l}`} aria-hidden="true" />
      <i className={`${s.door} ${s.r}`} aria-hidden="true" />
    </section>
  );
}
