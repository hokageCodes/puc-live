'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { LogOut } from 'lucide-react';
import { LOGO, NAV } from './nav';
import s from './index.module.css';

const CLOSE_MS = 380; // matches the closing animation in index.module.css
const NAME = 'Paul Usoro & Co';

// The same bar and full-screen index as the public site: a logo, a Menu button, and a page of big links.
export default function Index({ ctx }) {
  const dialog = useRef(null);
  const timer = useRef(null);
  const [closing, setClosing] = useState(false);
  const { pathname, user, initials, displayName, signOut } = ctx;
  const current = NAV.find((n) => n.active(pathname))?.key;

  const close = useCallback(() => {
    const d = dialog.current;
    if (!d?.open) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { d.close(); return; }
    setClosing(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => d.close(), CLOSE_MS);
  }, []);

  // Browser back and forward while the menu is open.
  useEffect(() => { close(); }, [pathname, close]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const open = () => {
    clearTimeout(timer.current);
    setClosing(false);
    dialog.current.showModal();
  };
  const onNavigate = (e) => { if (!(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)) close(); };

  return (
    <>
      <header className={s.bar}>
        <Link href="/diary" className={s.brand} aria-label="Court Diary home">
          <Image src={LOGO} alt="" width={74} height={52} priority />
          <h1>Court Diary</h1>
        </Link>
        <button type="button" aria-haspopup="dialog" onClick={open}>
          Menu <i aria-hidden="true" />
        </button>
      </header>

      <dialog
        ref={dialog}
        className={s.overlay}
        data-closing={closing}
        aria-label="Menu"
        onCancel={(e) => { e.preventDefault(); close(); }}
        onClose={() => setClosing(false)}
      >
        <div className={s.top}>
          <Image src={LOGO} alt="" width={74} height={52} />
          <button type="button" onClick={close}>Close</button>
        </div>

        <div className={s.body}>
          <nav aria-label="Diary navigation">
            <ul>
              {NAV.map(({ key, href, label, Icon }, i) => (
                <li key={key}>
                  <div className={s.row} style={{ '--i': i }}>
                    <Link href={href} className={s.link} aria-current={current === key ? 'page' : undefined} onClick={onNavigate}>
                      <Icon className={s.icon} aria-hidden="true" />
                      {label}
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </nav>

          {user && (
            <div className={s.account} style={{ '--i': NAV.length }}>
              {user.profilePhoto ? (
                <img src={user.profilePhoto} alt="" className={s.avatar} />
              ) : (
                <span className={s.avatar} aria-hidden="true">{initials}</span>
              )}
              <p>Signed in as</p>
              <b>{displayName}</b>
              <span>{user.email || '—'}</span>
              {user.department?.name && <em>{user.department.name}</em>}
            </div>
          )}
        </div>

        <div className={s.foot}>
          <span>{NAME}</span>
          {user && (
            <button type="button" className={s.signout} onClick={() => { close(); signOut(); }}>
              <LogOut aria-hidden="true" /> Sign out
            </button>
          )}
        </div>
      </dialog>
    </>
  );
}
