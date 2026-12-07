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
      <p className={s.firm}>Paul Usoro &amp; Co.</p>

      <div className={s.pad}>
        <i className={`${s.ring} ${s.r1}`} aria-hidden="true" />
        <i className={`${s.ring} ${s.r2}`} aria-hidden="true" />

        <div className={s.sheet}>
          <div className={s.head} aria-hidden="true">
            <span>Court Diary</span>
            <span>{monthYear || ' '}</span>
          </div>

          <div className={s.date} aria-hidden="true">
            <b>{today ? today.getDate() : ' '}</b>
            <span>{weekday || ' '}</span>
          </div>

          <div className={s.body}>
            <h1>Court Diary sign in</h1>
            <p className={s.lead}>Sign in with your staff credentials to view and update your team&apos;s court diary.</p>
            <p className={s.note}>Same staff account as leave; this page opens your diary only.</p>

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

            <div className={s.links}>
              <Link href="/leave/activate">Activate account</Link>
              <Link href="/leave/forgot">Forgot password?</Link>
            </div>
          </div>
        </div>
      </div>

      <p className={s.other}>
        Looking for leave instead? <Link href="/leave/login">Leave portal sign in</Link>
      </p>
    </main>
  );
}
