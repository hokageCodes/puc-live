'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import s from './Footer.module.css';

const NAME = 'Paul Usoro & Co';

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/firm', label: 'The Firm' },
  { href: '/expertise', label: 'Expertise' },
  { href: '/people', label: 'People' },
  { href: '/careers', label: 'Careers' },
  { href: '/news', label: 'News' },
  { href: '/contact', label: 'Contact' },
  { href: '/job-openings', label: 'Job Offers' },
];

const SOCIAL = [
  { label: 'LinkedIn', icon: FaLinkedinIn, href: 'https://linkedin.com/company/paul-usoro-&-co' },
  { label: 'Instagram', icon: FaInstagram, href: 'https://instagram.com/paulusoroandco?igsh=MTJrcGswZNn2cHB2bg==' },
];

export default function Footer() {
  const ref = useRef(null);

  // A footer sits too low to be scroll-linked, so the letters rise once it is seen.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current;
    el.setAttribute('data-armed', '');
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.setAttribute('data-in', '');
        observer.disconnect();
      },
      { threshold: 0.6 }
    );
    observer.observe(el.querySelector('[data-wordmark]'));
    return () => observer.disconnect();
  }, []);

  return (
    <footer ref={ref} className={s.footer}>
      <div className={s.top}>
        <nav aria-label="Footer" className={s.nav}>
          <ul>
            {LINKS.map((l) => (
              <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
            ))}
          </ul>
        </nav>
        <ul className={s.social}>
          {SOCIAL.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noreferrer" aria-label={label}>
                <Icon aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className={s.word} data-wordmark>
        <span className="sr-only">{NAME}</span>
        {[...NAME].map((ch, i) => (
          <span key={i} className={s.letter} aria-hidden="true" style={{ '--i': i }}>
            {ch === ' ' ? ' ' : ch}
          </span>
        ))}
      </p>
      <p className={s.legal}>
        © {new Date().getFullYear()} <Link href="/">{NAME}™</Link>. All Rights Reserved.
      </p>
    </footer>
  );
}
