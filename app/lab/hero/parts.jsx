import Link from 'next/link';
import s from './parts.module.css';

// Wording copied from the live hero.
// The non-breaking space keeps "& Co" on one line.
export const NAME = 'Paul Usoro &\u00a0Co';
export const LINE = 'A leading full-service law firm, providing top-notch legal services to both local and international clients.';
export const BUILDING = '/assets/img/Careers1.webp';
export const LIBRARY = '/assets/img/firm.webp';
export const CITY = '/assets/img/Lagos.webp';

export function Cta({ light = false }) {
  return (
    <Link href="/expertise" className={light ? s.light : s.cta}>
      Our Practice Areas <span aria-hidden="true">→</span>
    </Link>
  );
}
