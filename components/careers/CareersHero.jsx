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
        <Link href="/job-openings">See Job Openings <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}
