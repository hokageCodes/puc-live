'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { LogOut } from 'lucide-react';
import { LOGO, formatRoles } from './nav';
import s from './index.module.css';

const CLOSE_MS = 380; // matches the closing animation in index.module.css
const NAME = 'Paul Usoro & Co';

// The same bar and full-screen index as the public site, the diary and the admin area, for the leave portal.
export default function Index({ items, isActive, pathname, user, onSignOut }) {
  const dialog = useRef(null);
  const timer = useRef(null);
  const [closing, setClosing] = useState(false);
  const initials = `${user?.firstName?.[0] ?? ''}${user?.lastName?.[0] ?? ''}`.toUpperCase() || 'U';

  const close = useCallback(() => {
    const d = dialog.current;
    if (!d?.open) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { d.close(); return; }
    setClosing(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => d.close(), CLOSE_MS);
  }, []);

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
        <Link href="/leave/dashboard" className={s.brand} aria-label="Leave Portal home">
          <Image src={LOGO} alt="" width={74} height={52} priority />
          <p><span>Paul Usoro &amp; Co.</span><b>Leave Portal</b></p>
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
          <nav aria-label="Leave portal navigation">
            <ul>
              {items.map(({ href, label, description, icon: Icon }, i) => (
                <li key={href}>
                  <div className={s.row} style={{ '--i': i }}>
                    <Link href={href} className={s.link} aria-current={isActive(href) ? 'page' : undefined} onClick={onNavigate}>
                      <Icon className={s.icon} aria-hidden="true" />
                      <span className={s.text}>
                        {label}
                        <small>{description}</small>
                      </span>
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </nav>

          {user && (
            <div className={s.account} style={{ '--i': items.length }}>
              {user.avatarUrl ? (
                <img src={user.avatarUrl} alt="" className={s.avatar} />
              ) : (
                <span className={s.avatar} aria-hidden="true">{initials}</span>
              )}
              <p>Signed in as</p>
              <b>{user.firstName} {user.lastName}</b>
              <span>{formatRoles(user.roles)}</span>
              {user.team?.name ? <span>Team: {user.team.name}</span> : null}
              {user.department?.name ? <span>Department: {user.department.name}</span> : null}
            </div>
          )}
        </div>

        <div className={s.foot}>
          <span>{NAME} · Leave Portal</span>
          <button type="button" className={s.signout} onClick={() => { close(); onSignOut(); }}>
            <LogOut aria-hidden="true" /> Sign out
          </button>
        </div>
      </dialog>
    </>
  );
}
