'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { resolveLeaveSafeRedirect, useLeaveAuth } from '../../../components/leave/LeaveAuthContext';
import Horizon from '../../../components/leave/login/Horizon';

export default function LeaveLoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { signIn, status, isAuthenticated } = useLeaveAuth();

  const nextParam = searchParams.get('next');
  const afterLogin = useMemo(() => resolveLeaveSafeRedirect(nextParam), [nextParam]);

  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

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

  const f = { form, change: handleChange, error, busy, checking: status === 'loading', onSubmit: handleSubmit };
  return <Horizon f={f} />;
}
