import Link from 'next/link';
import s from './PeopleCta.module.css';

// Wording is the firm's existing copy; Careers replaces the old Our Services button.
const TITLE = 'Ready to Work with Us?';
const BODY = 'Our team is ready to provide you with exceptional legal services. Contact us today to discuss your needs.';
const CONTACT = { href: '/contact', label: 'Get in Touch' };
const CAREERS = { href: '/careers', label: 'Careers' };


export default function PeopleCta() {
  const ring = `${CONTACT.label.toUpperCase()} · ${CONTACT.label.toUpperCase()} · ${CONTACT.label.toUpperCase()} · `;
  return (
    <section className={s.section}>
      <div className={s.words}><h2>{TITLE}</h2><p>{BODY}</p>
        <Link href={CAREERS.href} className={s.second}>{CAREERS.label} <span aria-hidden="true">→</span></Link>
      </div>
      <Link href={CONTACT.href} className={s.seal} aria-label={CONTACT.label}>
        <svg viewBox="0 0 200 200" aria-hidden="true">
          <defs><path id="circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
          <text><textPath href="#circle" startOffset="0">{ring}</textPath></text>
        </svg>
        <b aria-hidden="true">→</b>
      </Link>
    </section>
  );
}
