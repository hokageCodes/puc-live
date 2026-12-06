import Link from 'next/link';
import s from './ContactRecruitment.module.css';

// The question as a raised bubble, our answer in reply, and the button as the reply box.
export default function ContactRecruitment() {
  return (
    <section className={s.section}>
      <div className={s.thread}>
        <div className={`${s.bubble} ${s.out}`}><h2>Enquiries about recruitment?</h2></div>
        <div className={`${s.bubble} ${s.in}`}>
          <p>We are here to help. Learn more about our recruitment process and find the right career opportunity for you.</p>
        </div>
        <Link href="/careers" className={s.composer} aria-label="Explore Careers">
          <span>Explore Careers</span><i aria-hidden="true">→</i>
        </Link>
      </div>
    </section>
  );
}
