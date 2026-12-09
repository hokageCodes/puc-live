'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import { useLeaveAuth, useLeaveGuard } from '../../../../components/leave/LeaveAuthContext';
import useRequestForm from '../../../../components/leave/request/useRequestForm';
import RequestForm from '../../../../components/leave/request/RequestForm';
import { ChainList } from '../../../../components/leave/request/ChainPopup';
import s from '../../../../components/leave/request/request.module.css';

// The form needs the router, so it sits in its own component under the guard.
function Page({ user, basePath }) {
  const router = useRouter();
  const f = useRequestForm({
    onSuccess: () => router.push(`${basePath}/requests`),
    onCancel: () => router.push(`${basePath}/dashboard`),
  });
  return (
    <div className={`${s.vars} ${s.page}`}>
      <header className={s.pageHead}>
        <p className={s.eyebrow}>New leave request</p>
        <h1 className={s.pageTitle}>Let’s plan your time off</h1>
        <p className={s.pageLede}>Complete the form below to notify your approvers and HR operations. Fields marked * are required.</p>
      </header>
      <div className={s.pageGrid}>
        <section className={s.card} aria-label="Request details"><RequestForm f={f} /></section>
        <aside className={s.aside}>
          <section className={s.card} aria-label="Approval chain">
            <h2 className={s.cardTitle}>Approval chain</h2>
            <p className={s.chainLede}>Your request moves through each stage automatically once the one before it is approved.</p>
            <ChainList user={user} />
          </section>
          <section className={s.card} aria-label="Helpful links">
            <h2 className={s.cardTitle}>Helpful links</h2>
            <ul className={s.links}>
              <li><Link href={`${basePath}/requests`}>View past requests<ChevronRight aria-hidden="true" /></Link></li>
              <li><a href="mailto:hr@paulusoro.com">Contact HR support<ChevronRight aria-hidden="true" /></a></li>
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}

export default function LeaveRequestCreatePage() {
  const { user, status, basePath } = useLeaveAuth();
  const { isAuthenticated } = useLeaveGuard();

  if (status === 'loading' || status === 'authenticating' || !isAuthenticated) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="rounded-lg border border-slate-200 bg-slate-50 px-6 py-4 text-sm text-slate-600">
          Preparing your request form…
        </div>
      </div>
    );
  }

  return <Page user={user} basePath={basePath} />;
}
