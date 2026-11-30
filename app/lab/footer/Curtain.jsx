import Image from 'next/image';
import Link from 'next/link';
import { LOGO, NAME, OFFICES, PAGES, RESOURCES, SOCIAL } from './content';
import { Legal, Social } from './parts';
import s from './curtain.module.css';

// The page lifts away to uncover the footer waiting underneath.
export default function Curtain() {
  return (
    <footer className={s.wrap}>
      <div className={s.inner}>
        <Link href="/" className={s.brand}>
          <Image src={LOGO} alt="" width={120} height={84} />
          <span>{NAME}</span>
        </Link>
        <div className={s.columns}>
          <nav aria-label="Footer">
            <ul>{PAGES.slice(1).map((p) => <li key={p.href}><Link href={p.href}>{p.label}</Link></li>)}</ul>
          </nav>
          <div>
            <h2>Resources</h2>
            <ul className={s.links}>{RESOURCES.map((p) => <li key={p.href}><Link href={p.href}>{p.label}</Link></li>)}</ul>
          </div>
          <div>
            <h2>Our Locations</h2>
            <ul className={s.links}>{OFFICES.map((o) => <li key={o.city}><Link href="/contact">{o.city}</Link></li>)}</ul>
          </div>
          <div>
            <h2>Follow us</h2>
            <Social />
          </div>
        </div>
        <Legal />
      </div>
    </footer>
  );
}
