'use client';
import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAdminAuth } from '../../../components/admin/AdminAuthContext';
import Vault from '../../../components/admin/login/Vault';

export default function AdminLoginPage() {
  const router = useRouter();
  const { login } = useAdminAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [ok, setOk] = useState(false);
  const hold = useRef(0); // how long the view wants to show "unlocked" before moving on

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await login(form.email, form.password);

      if (!result.success) {
        setError(result.error || 'Login failed');
        return;
      }

      if (hold.current > 0) {
        setOk(true);
        await new Promise((r) => setTimeout(r, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 300 : hold.current));
      }
      router.replace('/admin/dashboard');
    } catch (err) {
      console.error('Login error:', err);
      setError('Connection error. Please check if the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const f = { form, change: handleChange, error, loading: loading || ok, ok, hold, onSubmit: handleSubmit };
  return <Vault f={f} />;
}
