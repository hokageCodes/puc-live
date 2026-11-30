import Image from 'next/image';
import Link from 'next/link';
import s from './OurPracticeAreas.module.css';

const AREAS = [
  { id: 'adr-and-advocacy', title: 'ADR & Advocacy', image: '/assets/img/adr.webp' },
  { id: 'transportation-law', title: 'Transport Law', image: '/assets/img/road.webp' },
  { id: 'banking-and-finance', title: 'Banking and Finance', image: '/assets/img/banking.webp' },
  { id: 'capital-market', title: 'Capital Markets', image: '/assets/img/expertise/Capital.webp' },
  { id: 'communication-law', title: 'Communications Law', image: '/assets/img/expertise/Communications.webp' },
  { id: 'energy-environment', title: 'Energy and Environmental Law', image: '/assets/img/expertise/energy.webp' },
];

const href = (area) => `/expertise#${area.id}`;

export default function PracticeAreasSection() {
  return (
    <section className={s.section} aria-labelledby="practice-title">
      <div className={s.head}>
        <h2 id="practice-title">OUR PRACTICE AREAS</h2>
        <p>Pioneering legal excellence through innovation, integrity, and unwavering commitment to justice.</p>
      </div>
      <ul className={s.grid}>
        {AREAS.map((a) => (
          <li key={a.id}>
            <Link href={href(a)} className={s.card}>
              <span className={s.photo}>
                <Image src={a.image} alt="" fill sizes="(min-width: 960px) 360px, (min-width: 640px) 45vw, 90vw" />
              </span>
              <span className={s.tab}>
                <span className={s.name}>{a.title}</span>
              </span>
              <span className={s.go} aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className={s.all}>
        <Link href="/expertise">See All Practice Areas <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}
