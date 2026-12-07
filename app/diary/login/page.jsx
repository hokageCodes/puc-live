'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_DIARY_POST_LOGIN,
  resolveLeaveSafeRedirect,
  useLeaveAuth,
} from '../../../components/leave/LeaveAuthContext';
import s from './DiaryLogin.module.css';

// The page is a tear-off desk-calendar leaf: today's date on top, the sign-in written on the page.
export default function DiaryLoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { signIn, status, isAuthenticated } = useLeaveAuth();

  const nextParam = searchParams.get('next');
  const afterLogin = useMemo(
    () => resolveLeaveSafeRedirect(nextParam, DEFAULT_DIARY_POST_LOGIN),
    [nextParam]
  );

  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [today, setToday] = useState(null);

  // The date is read in the browser so it is always the visitor's own today.
  useEffect(() => { setToday(new Date()); }, []);

  useEffect(() => {
    if (isAuthenticated) {
      router.replace(afterLogin);
    }
  }, [afterLogin, isAuthenticated, router]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await signIn(form.email, form.password);
      router.replace(afterLogin);
    } catch (err) {
      setError(err.message || 'Unable to sign in. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const busy = submitting || status === 'authenticating';
  const weekday = today?.toLocaleDateString('en-GB', { weekday: 'long' });
  const monthYear = today?.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });

  return (
    <main className={s.page}>
      <header className={s.intro}>
        <p className={s.firm}>Paul Usoro &amp; Co.</p>
      </header>

      <div className={s.pad}>
        <div className={s.sheet}>
          <div className={s.head} aria-hidden="true">
            <i className={s.hole} />
            <span>Court Diary</span>
            <i className={s.hole} />
          </div>

          <div className={s.date} aria-hidden="true">
            <b>{today ? today.getDate() : ' '}</b>
            <span>
              {weekday || ' '}
              <em>{monthYear || ' '}</em>
            </span>
          </div>

          <div className={s.body}>
            {/* Not shown, but it names the page for screen readers; the gap it leaves is kept. */}
            <h1 className={s.srOnly}>Court Diary sign in</h1>
            <div className={s.gap} aria-hidden="true" />

            {status === 'loading' && (
              <div className={s.notice} role="status">Checking your session…</div>
            )}

            {error && (
              <div className={`${s.notice} ${s.error}`} role="alert">{error}</div>
            )}

            <form onSubmit={handleSubmit} className={s.form}>
              <div className={s.field}>
                <label htmlFor="diary-email">Work email</label>
                <input
                  id="diary-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  disabled={busy}
                  placeholder="you@paulusoro.com"
                />
              </div>

              <div className={s.field}>
                <div className={s.row}>
                  <label htmlFor="diary-password">Password</label>
                  <button type="button" className={s.toggle} onClick={() => setShowPassword((prev) => !prev)}>
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
                <input
                  id="diary-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  disabled={busy}
                  placeholder="Enter your password"
                />
              </div>

              <button type="submit" disabled={busy} className={s.submit}>
                {busy ? 'Signing in…' : 'Sign in to diary'} {!busy && <span aria-hidden="true">→</span>}
              </button>
            </form>
          </div>
        </div>
      </div>

      <nav className={s.links} aria-label="Account help">
        <Link href="/leave/activate">Activate account</Link>
        <Link href="/leave/forgot">Forgot password?</Link>
      </nav>
    </main>
  );
}
