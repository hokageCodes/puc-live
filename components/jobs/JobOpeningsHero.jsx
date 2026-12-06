import Link from 'next/link';
import { OPENINGS } from './openings';
import s from './JobOpeningsHero.module.css';

// A notice on a sheet of paper with its corner folded over, lying on the table.
export default function JobOpeningsHero() {
  return (
    <section className={s.section}>
      <div className={s.lift}>
      <article className={s.sheet}>
        <i className={s.fold} aria-hidden="true" />
        <h1>Job Openings</h1>
        {OPENINGS.length === 0 && <p className={s.status}>No job openings at this time.</p>}
        <Link href="/careers" className={s.button}>Careers <span aria-hidden="true">→</span></Link>
        <p className={s.apply}>
          We invite qualified applicants to join us by sending their application to the Human Resource Manager at{' '}
          <a href="mailto:careers@paulusoro.com" className={s.mail}>careers@paulusoro.com</a>.
        </p>
      </article>
      </div>
    </section>
  );
}
