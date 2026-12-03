import Link from 'next/link';
import s from './CareersHero.module.css';

// The title's own question mark, drawn enormous, is the only graphic on the page.
export default function CareersHero() {
  return (
    <section className={s.section}>
      <span className={s.mark} aria-hidden="true">?</span>
      <div className={s.copy}>
        <h1>Interested in Joining?</h1>
        <p>
          At PUC, we recruit and retain legal professionals with strong academic
          backgrounds, the ability to solve complex issues, and provide sound legal
          advice to clients. We allow our lawyers to define their career paths
          within the ambit of advocacy and transactional practice, helping them
          develop specialized skills in preferred practice areas.
        </p>
        <p>
          Our reputation for unparalleled service delivery is attributed to
          recruiting, developing, and training persons with brilliant academic
          backgrounds and relevant skills. We value continuous learning by
          organizing in-house training sessions and sponsoring professional courses.
        </p>
        <p>
          We invite qualified applicants to join us by sending their application to
          the Human Resource Manager at{' '}
          <a href="mailto:careers@paulusoro.com" className={s.mail}>careers@paulusoro.com</a>.
        </p>
        <Link href="/job-openings">See Job Openings <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}
