'use client';

import { useState } from 'react';
import { toast } from 'react-toastify';
import { Shield, Sun, Moon, Lock, Save } from 'lucide-react';
import { useAdminTheme } from '../../../../components/admin/AdminThemeContext';
import u from '../../../../components/admin/ui.module.css';
import c from '../../../../components/admin/settings.module.css';

function PasswordField({ id, label, value, onChange, autoComplete }) {
  const [show, setShow] = useState(false);
  return (
    <div className={c.field}>
      <div className={c.labelRow}>
        <label htmlFor={id}>{label}</label>
        <button type="button" className={c.show} onClick={() => setShow((v) => !v)} aria-pressed={show}>{show ? 'Hide' : 'Show'}</button>
      </div>
      <input id={id} type={show ? 'text' : 'password'} value={value} onChange={onChange} placeholder="••••••••" autoComplete={autoComplete} />
    </div>
  );
}

export default function SettingsPage() {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { theme, setTheme } = useAdminTheme();

  const chooseTheme = (next) => {
    if (next === theme) return;
    setTheme(next);
    toast.success(`Switched to ${next} mode.`);
  };

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();

    if (!currentPassword.trim() || !newPassword.trim()) {
      toast.warn('Please fill in the required password fields.');
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error('New passwords do not match.');
      return;
    }

    try {
      setLoading(true);
      toast.success('Password update request sent (placeholder).');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      console.error('Password update failed:', err);
      toast.error('Failed to update password.');
    } finally {
      setLoading(false);
    }
  };

  const ThemeIcon = theme === 'light' ? Sun : Moon;

  return (
    <div className={`${u.root} ${u.page}`}>
      <header className={`${u.card} ${u.pad} ${c.head}`}>
        <div className={c.headText}>
          <p className={u.eyebrow}>Admin Preferences</p>
          <h1 className={u.title}>Settings</h1>
          <p className={u.sub}>
            Control account security, choose your preferred theme, and manage upcoming admin personalisation features.
          </p>
        </div>
        <span className={c.secure}>
          <Shield aria-hidden="true" />
          Secure by default
        </span>
      </header>

      <div className={c.grid}>
        <section className={`${u.card} ${u.pad}`}>
          <div className={c.title}>
            <span className={u.badge}><Lock aria-hidden="true" /></span>
            <div>
              <h2 className={u.h2}>Update password</h2>
              <p className={`${u.muted}`} style={{ fontSize: 15.5 }}>Change your admin password to keep access secure.</p>
            </div>
          </div>

          <form onSubmit={handlePasswordUpdate} className={c.form}>
            <PasswordField id="current-password" label="Current password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} autoComplete="current-password" />

            <div className={c.two}>
              <PasswordField id="new-password" label="New password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} autoComplete="new-password" />
              <PasswordField id="confirm-password" label="Confirm new password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} autoComplete="new-password" />
            </div>

            <div className={c.note}>
              <b>Session reminder</b>
              <p>Make sure you save any ongoing work before changing your password.</p>
            </div>

            <button type="submit" disabled={loading} className={`${u.btn} ${c.submit}`}>
              <Save aria-hidden="true" />
              {loading ? 'Updating…' : 'Update password'}
            </button>
          </form>
        </section>

        <aside className={c.stack}>
          <section className={`${u.card} ${u.pad}`}>
            <div className={c.mode}>
              <h2 className={u.h2}>Theme preference</h2>
              <span className={c.now}><ThemeIcon aria-hidden="true" />{theme === 'light' ? 'Light' : 'Dark'} mode</span>
            </div>
            <p className={c.small}>Choose the admin appearance you prefer.</p>

            <div className={c.seg} role="group" aria-label="Theme">
              <button type="button" aria-pressed={theme === 'light'} onClick={() => chooseTheme('light')}>
                <Sun aria-hidden="true" /> Light
              </button>
              <button type="button" aria-pressed={theme === 'dark'} onClick={() => chooseTheme('dark')}>
                <Moon aria-hidden="true" /> Dark
              </button>
            </div>
            <p className={c.small}>
              Theme preference is saved per browser. Dark mode adjusts panels, typography, and navigation.
            </p>
          </section>
        </aside>
      </div>
    </div>
  );
}
