'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LogOut, Moon, Sun } from 'lucide-react';
import { toast } from 'react-toastify';
import { useAdminTheme } from '../AdminThemeContext';
import { useAdminAuth } from '../AdminAuthContext';
import { LOGO, NAV } from './nav';
import s from './index.module.css';

const CLOSE_MS = 380; // matches the closing animation in index.module.css

// The same bar and full-screen index as the public site and the court diary, for the admin area.
export default function Index({ admin }) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useAdminTheme();
  const { logout } = useAdminAuth();
  const dialog = useRef(null);
  const timer = useRef(null);
  const [closing, setClosing] = useState(false);
  const current = NAV.find((n) => n.active(pathname))?.key;
  const email = admin?.email || 'Admin';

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

  const signOut = async () => {
    close();
    try { await logout(); } catch (err) { console.error('Logout failed:', err); }
  };
  const swapTheme = () => {
    toggleTheme();
    toast.success('Theme updated. Enjoy the refreshed look!');
  };
  const ThemeIcon = theme === 'light' ? Sun : Moon;

  return (
    <>
      <header className={s.bar}>
        <Link href="/admin/dashboard" className={s.brand} aria-label="PUC Admin home">
          <Image src={LOGO} alt="" width={74} height={52} priority />
          <h1>Admin Dashboard</h1>
        </Link>
        <div className={s.tools}>
          <button type="button" className={s.theme} onClick={swapTheme} aria-label="Toggle theme"><ThemeIcon aria-hidden="true" /></button>
          <button type="button" aria-haspopup="dialog" onClick={open}>
            Menu <i aria-hidden="true" />
          </button>
        </div>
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
          <nav aria-label="Admin navigation">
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

          <div className={s.account} style={{ '--i': NAV.length }}>
            <span className={s.avatar} aria-hidden="true">A</span>
            <p>Signed in as</p>
            <b>Administrator</b>
            <span>{email}</span>
            <em>System Admin</em>
          </div>
        </div>

        <div className={s.foot}>
          <span>PUC Admin · Management Panel</span>
          <button type="button" className={s.themeText} onClick={swapTheme}>
            <ThemeIcon aria-hidden="true" /> {theme === 'light' ? 'Light' : 'Dark'} theme
          </button>
          <button type="button" className={s.signout} onClick={signOut}>
            <LogOut aria-hidden="true" /> Sign out
          </button>
        </div>
      </dialog>
    </>
  );
}
