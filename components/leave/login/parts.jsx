'use client';

import Link from 'next/link';
import { useId, useState } from 'react';
import s from './login.module.css';

// All of the page's wording, written once so every layout says exactly the same thing.
export const Title = ({ as: Tag = 'h1', className }) => <Tag className={className}>Leave Management Portal</Tag>;
export const Intro = ({ className }) => <p className={className}>Sign in to request time off, track approvals, and stay aligned with your team’s leave calendar.</p>;
export const Welcome = ({ className }) => <h2 className={className}>Welcome back</h2>;

export function Help({ className }) {
  return (
    <div className={className}>
      <b>Need help?</b>
      <span>Contact HR at <a href="mailto:hr@paulusoro.com">hr@paulusoro.com</a></span>
    </div>
  );
}

export const Copyright = ({ className }) => <p className={className}>&copy; {new Date().getFullYear()} Paul Usoro &amp; Co. All rights reserved.</p>;

export function Links({ className }) {
  return (
    <div className={className}>
      <Link href="/leave/forgot">Forgot password?</Link>
      <span>Court diary? <Link href="/diary/login">Sign in here</Link></span>
    </div>
  );
}

export const Checking = ({ f }) => (f.checking ? <p className={s.notice} role="status">Checking your session…</p> : null);
export const Problem = ({ f }) => (f.error ? <p className={s.error} role="alert">{f.error}</p> : null);

export function Email({ f, className = '' }) {
  const id = useId();
  return (
    <div className={`${s.field} ${className}`}>
      <label htmlFor={id}>Work email</label>
      <input id={id} name="email" type="email" autoComplete="email" value={f.form.email} onChange={f.change} required disabled={f.busy} placeholder="you@paulusoro.com" />
    </div>
  );
}

export function Password({ f, className = '' }) {
  const id = useId();
  const [show, setShow] = useState(false);
  return (
    <div className={`${s.field} ${className}`}>
      <div className={s.row}>
        <label htmlFor={id}>Password</label>
        <button type="button" className={s.toggle} onClick={() => setShow((v) => !v)} aria-pressed={show}>{show ? 'Hide' : 'Show'}</button>
      </div>
      <input id={id} name="password" type={show ? 'text' : 'password'} autoComplete="current-password" value={f.form.password} onChange={f.change} required disabled={f.busy} placeholder="Enter your password" />
    </div>
  );
}

export const Submit = ({ f, className = '' }) => (
  <button type="submit" disabled={f.busy} className={`${s.submit} ${className}`}>{f.busy ? 'Signing in…' : 'Sign in'}</button>
);
