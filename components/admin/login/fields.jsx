'use client';

import { useId, useState } from 'react';
import s from './fields.module.css';

// Shared by every layout so labels, autofill hints and errors are identical everywhere.
export function Email({ f, label = 'Email', autoFocus }) {
  const id = useId();
  return (
    <div className={s.field}>
      <label htmlFor={id}>{label}</label>
      <input id={id} type="email" name="email" autoComplete="username" autoFocus={autoFocus} value={f.form.email} onChange={f.change} placeholder="Enter your email" required disabled={f.loading} />
    </div>
  );
}

export function Password({ f, label = 'Password', autoFocus }) {
  const id = useId();
  const [show, setShow] = useState(false);
  return (
    <div className={s.field}>
      <div className={s.row}>
        <label htmlFor={id}>{label}</label>
        <button type="button" className={s.toggle} onClick={() => setShow((v) => !v)} aria-pressed={show}>{show ? 'Hide' : 'Show'}</button>
      </div>
      <input id={id} type={show ? 'text' : 'password'} name="password" autoComplete="current-password" autoFocus={autoFocus} value={f.form.password} onChange={f.change} placeholder="Enter your password" required disabled={f.loading} />
    </div>
  );
}

export const Problem = ({ f }) => (f.error ? <div className={s.error} role="alert">{f.error}</div> : null);

export function Submit({ f, children = 'Sign in', className = '' }) {
  return (
    <button type="submit" className={`${s.submit} ${className}`} disabled={f.loading}>
      {f.ok ? 'Unlocked' : f.loading ? 'Signing in...' : children}
    </button>
  );
}
