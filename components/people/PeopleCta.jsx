import Link from 'next/link';
import s from './PeopleCta.module.css';

// Wording is the firm's existing copy; Careers replaces the old Our Services button.
const TITLE = 'Ready to Work with Us?';
const BODY = 'Our team is ready to provide you with exceptional legal services. Contact us today to discuss your needs.';
const CONTACT = { href: '/contact', label: 'Get in Touch' };
const CAREERS = { href: '/careers', label: 'Careers' };


// The dots between the repeated words are drawn, so the words exist as text only once.
const DOTS = [0, 120, 240].map((k) => {
  const a = ((180 + k + 102.8 + 8.6) * Math.PI) / 180;
  return [Number((100 + 78 * Math.cos(a)).toFixed(2)), Number((100 + 78 * Math.sin(a)).toFixed(2))];
});

export default function PeopleCta() {
  return (
    <section className={s.section}>
      <div className={s.words}><h2>{TITLE}</h2><p>{BODY}</p>
        <Link href={CAREERS.href} className={s.second}>{CAREERS.label} <span aria-hidden="true">→</span></Link>
      </div>
      <Link href={CONTACT.href} className={s.seal} aria-label={CONTACT.label}>
        <svg viewBox="0 0 200 200" aria-hidden="true">
          <defs>
            <path id="circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
            <text id="ring-words"><textPath href="#circle" startOffset="0" textLength="140">{CONTACT.label.toUpperCase()}</textPath></text>
          </defs>
          <use href="#ring-words" />
          <use href="#ring-words" transform="rotate(120 100 100)" />
          <use href="#ring-words" transform="rotate(240 100 100)" />
          {DOTS.map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.2" fill="#fff" />)}
        </svg>
        <b aria-hidden="true">→</b>
      </Link>
    </section>
  );
}
