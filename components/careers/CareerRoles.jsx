import Link from 'next/link';
import s from './CareerRoles.module.css';

const FRESH = [
  'Minimum of Second Class Upper (2.1) degree from the University and Nigerian Law School',
  '0 to 2 years post-call-to-bar experience',
  'Excellent oral and written communication skills',
  'Basic knowledge of Nigerian laws',
  'Self-confidence and good IT skills',
];
// Listed here in the order that lines each row up with Fresh Counsel.
const EXPERIENCED = [
  'Minimum of Second Class Upper (2.1) degree from University and Nigerian Law School',
  '3 - 5 years practice experience in a reputable law firm',
  'Excellent oral and written communication',
  'Deep knowledge of Nigerian laws',
  'Leadership and negotiation skills',
];

export default function CareerRoles() {
  return (
    <section className={s.section}>
      <div className={s.table}>
        <h2 className={s.head}>Fresh Counsel</h2>
        <h2 className={s.head}>Experienced Counsel</h2>
        {FRESH.map((text, i) => (
          <div key={text} className={s.pair}>
            <p>{text}</p>
            <p>{EXPERIENCED[i]}</p>
          </div>
        ))}
      </div>

      <article className={s.intern}>
        <h2>Internship Program</h2>
        <div>
          <p>
            We encourage law students and law graduates to participate in our internship program.
            Interns work in various practice areas, gaining practical experience to complement their theoretical knowledge.
          </p>
          <p>
            Interested individuals should send their application letter and CV to{' '}
            <a href="mailto:careers@paulusoro.com" className={s.mail}>careers@paulusoro.com</a>.
          </p>
        </div>
      </article>

      <Link href="/job-openings" className={s.button}>See Job Openings <span aria-hidden="true">→</span></Link>
    </section>
  );
}
