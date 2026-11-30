'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  HiOutlineBriefcase,
  HiOutlineHome,
  HiOutlineMail,
  HiOutlineNewspaper,
  HiOutlineOfficeBuilding,
  HiOutlineUserGroup,
  HiOutlineUsers,
} from 'react-icons/hi';
import { FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import s from './Navbar.module.css';

const CLOSE_MS = 380; // matches the closing animation in Navbar.module.css
const LOGO = '/assets/img/puc-logo.webp';
const NAME = 'Paul Usoro & Co';

// Only pages that open on a dark image can carry the transparent bar.
const DARK_TOP = ['/'];

const PAGES = [
  {
    path: '/',
    label: 'Home',
    icon: HiOutlineHome,
    image: '/assets/img/Careers1.webp',
    line: 'A leading full-service law firm, providing top-notch legal services to both local and international clients.',
  },
  { path: '/firm', label: 'The Firm', icon: HiOutlineOfficeBuilding },
  { path: '/expertise', label: 'Expertise', icon: HiOutlineBriefcase, expandable: true },
  { path: '/people', label: 'People', icon: HiOutlineUsers, line: 'Meet the exceptional legal minds who drive our success.' },
  { path: '/careers', label: 'Careers', icon: HiOutlineUserGroup, line: 'Interested in Joining?' },
  { path: '/news', label: 'News', icon: HiOutlineNewspaper, line: 'Insights, updates, and thought leadership from our team' },
  { path: '/contact', label: 'Contact', icon: HiOutlineMail, expandable: true },
];

const FIRM = [
  { title: 'Our Vision', text: 'Our vision is to be the foremost legal firm in Africa.' },
  { title: 'Our Mission', text: 'To contribute to societal growth through unparalleled legal services.' },
];

const OFFICES = [
  { city: 'Lagos', address: 'PUC Tower, Plot 999C, 7th floor, Danmole Street, P O Box 71605, Victoria Island, Lagos, Nigeria.', phone: '234 (01) 2714842-5' },
  { city: 'Abuja', address: 'Abia House Central Business District, Abuja, Nigeria.', phone: '+234 (09) 623 2182' },
  { city: 'Uyo', address: '1st Floor, Left Wing, APICO House, Abak Road, P. O. Box 2212, Uyo, Akwa Ibom State, Nigeria.', phone: '+234 85 203690' },
];

const SOCIAL = [
  { label: 'LinkedIn', icon: FaLinkedinIn, href: 'https://linkedin.com/company/paul-usoro-&-co' },
  { label: 'Instagram', icon: FaInstagram, href: 'https://instagram.com/paulusoroandco?igsh=MTJrcGswZNn2cHB2bg==' },
];

const isWithin = (pathname, path) =>
  path === '/' ? pathname === '/' : pathname === path || pathname.startsWith(`${path}/`);

function Panel({ page, practices, onNavigate, showImage }) {
  if (page.path === '/expertise') {
    return (
      <ul className={s.practices}>
        {practices.map((p) => (
          <li key={p.id}>
            <Link href={`/expertise#${p.id}`} onClick={onNavigate}>{p.title}</Link>
          </li>
        ))}
      </ul>
    );
  }
  if (page.path === '/firm') {
    return FIRM.map((f) => (
      <div key={f.title} className={s.pair}>
        <h3>{f.title}</h3>
        <p>{f.text}</p>
      </div>
    ));
  }
  if (page.path === '/contact') {
    return OFFICES.map((o) => (
      <div key={o.city} className={s.pair}>
        <h3>{o.city}</h3>
        <p>{o.address}</p>
        <p>{o.phone}</p>
      </div>
    ));
  }
  return (
    <>
      {showImage && page.image && (
        <Image src={page.image} alt="" width={1114} height={738} sizes="(min-width: 900px) 40vw, 1px" />
      )}
      <p className={s.line}>{page.line}</p>
    </>
  );
}

export default function NavBar({ practices = [] }) {
  const pathname = usePathname();
  const dialog = useRef(null);
  const timer = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [closing, setClosing] = useState(false);
  const [active, setActive] = useState('/');
  const [expanded, setExpanded] = useState(null);
  // The photo is only fetched once someone has actually opened the menu.
  const [hasOpened, setHasOpened] = useState(false);

  const current = PAGES.find((p) => isWithin(pathname, p.path))?.path;
  const solid = scrolled || !DARK_TOP.includes(pathname);

  useEffect(() => {
    const read = () => setScrolled(window.scrollY > 24);
    read();
    window.addEventListener('scroll', read, { passive: true });
    return () => window.removeEventListener('scroll', read);
  }, [pathname]);

  const close = useCallback(() => {
    const d = dialog.current;
    if (!d?.open) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      d.close();
      return;
    }
    setClosing(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => d.close(), CLOSE_MS);
  }, []);

  // Covers browser back and forward while the menu is open.
  useEffect(() => {
    close();
  }, [pathname, close]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const open = () => {
    clearTimeout(timer.current);
    setClosing(false);
    setActive(current ?? '/');
    setExpanded(null);
    setHasOpened(true);
    dialog.current.showModal();
  };

  // Opening a link in a new tab should leave the menu as it is.
  const onNavigate = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    close();
  };

  return (
    <>
      <header className={s.bar} data-solid={solid}>
        <Link href="/" aria-label={NAME}>
          <Image src={LOGO} alt="" width={74} height={52} priority />
        </Link>
        <button type="button" aria-haspopup="dialog" onClick={open} data-menu-button>
          Menu <i aria-hidden="true" />
        </button>
        {/* Without JavaScript the button cannot work, so show plain links instead. */}
        <noscript>
          <style>{'[data-menu-button]{display:none!important}'}</style>
          <nav className={s.fallback} aria-label="Main">
            {PAGES.map((p) => <a key={p.path} href={p.path}>{p.label}</a>)}
          </nav>
        </noscript>
      </header>

      <dialog
        ref={dialog}
        className={s.overlay}
        data-closing={closing}
        aria-label="Menu"
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClose={() => setClosing(false)}
      >
        <div className={s.top}>
          <Image src={LOGO} alt="" width={74} height={52} />
          <button type="button" onClick={close}>Close</button>
        </div>
        <div className={s.body}>
          <nav aria-label="Main">
            <ul>
              {PAGES.map((p, i) => {
                const Icon = p.icon;
                const isActive = active === p.path;
                const isExpanded = expanded === p.path;
                return (
                  <li key={p.path}>
                    <div className={s.row} style={{ '--i': i }}>
                      <Link
                        href={p.path}
                        className={s.link}
                        aria-current={current === p.path ? 'page' : undefined}
                        data-active={isActive}
                        onClick={onNavigate}
                        onMouseEnter={() => setActive(p.path)}
                        onFocus={() => setActive(p.path)}
                      >
                        <Icon className={s.icon} aria-hidden="true" />
                        {p.label}
                      </Link>
                      {p.expandable && (
                        <button
                          type="button"
                          className={s.expand}
                          aria-label={p.label}
                          aria-expanded={isExpanded}
                          onClick={() => setExpanded(isExpanded ? null : p.path)}
                        >
                          {isExpanded ? '−' : '+'}
                        </button>
                      )}
                    </div>
                    {/* Sits right after its link so Tab moves from the item into its panel. */}
                    {(isActive || isExpanded) && (
                      <div className={s.panel} data-active={isActive} data-expanded={isExpanded}>
                        <Panel page={p} practices={practices} onNavigate={onNavigate} showImage={hasOpened} />
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
        <div className={s.foot}>
          <span>{NAME}</span>
          <div className={s.social}>
            {SOCIAL.map(({ label, href, icon: Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
                <Icon className={s.socialIcon} aria-hidden="true" />
                <span className={s.socialName}>{label}</span>
              </a>
            ))}
          </div>
        </div>
      </dialog>
    </>
  );
}
