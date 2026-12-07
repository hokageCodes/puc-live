'use client';

import { useEffect } from 'react';
import { Lock, LockOpen } from 'lucide-react';
import { Email, Password, Problem, Submit } from './fields';
import s from './vault.module.css';

// A lock that clicks open once the details are right, then the page moves on.
export default function Vault({ f }) {
  const hold = f.hold;
  useEffect(() => {
    if (hold) hold.current = 1100;
  }, [hold]);
  const Icon = f.ok ? LockOpen : Lock;
  return (
    <main className={s.page}>
      <form className={s.card} onSubmit={f.onSubmit} aria-busy={f.loading}>
        <span className={s.badge} data-ok={f.ok} data-working={f.loading && !f.ok} aria-hidden="true">
          <Icon key={f.ok ? 'open' : 'shut'} />
        </span>
        <h1>{f.ok ? 'Welcome' : 'Admin sign in'}</h1>
        <p className={s.sr} role="status">{f.ok ? 'Signed in. Opening the dashboard.' : ''}</p>
        <Problem f={f} />
        <Email f={f} />
        <Password f={f} />
        <Submit f={f}>Unlock</Submit>
      </form>
    </main>
  );
}
