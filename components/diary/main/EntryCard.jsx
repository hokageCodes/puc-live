'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Building2, Hash, Pencil, Trash2 } from 'lucide-react';
import { ApiError, diaryApi } from '../../../utils/api';
import { leaveUserInitials } from '../../../utils/diaryUserDisplay';
import { STATUS_LABEL, diaryBase } from './entries';
import s from './entry.module.css';

const creator = (c) => {
  if (!c || typeof c !== 'object') return 'Team member';
  return `${String(c.firstName || '').trim()} ${String(c.lastName || '').trim()}`.trim() || 'Team member';
};
const submitted = (iso) => {
  const d = iso ? new Date(iso) : null;
  if (!d || Number.isNaN(d.getTime())) return '';
  return d.toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
};

// One matter on the diary, set as a raised card. The matter title is the biggest thing on it.
export default function EntryCard({ entry, onDeleted, disabled }) {
  const base = diaryBase(usePathname());
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const by = entry.createdBy && typeof entry.createdBy === 'object' ? entry.createdBy : null;
  const initials = leaveUserInitials(by ? { firstName: by.firstName, lastName: by.lastName, email: by.email } : null);

  const remove = async () => {
    if (busy || disabled) return;
    if (!window.confirm('Delete this diary entry? This cannot be undone.')) return;
    setError('');
    setBusy(true);
    try {
      await diaryApi.deleteEntry(entry._id);
      onDeleted(entry._id);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : err?.message || 'Could not delete entry.');
    } finally {
      setBusy(false);
    }
  };

  const d = entry.appearanceDate ? new Date(entry.appearanceDate) : null;
  const valid = d && !Number.isNaN(d.getTime());
  const when = submitted(entry.createdAt);

  return (
    <article className={s.card}>
      <div className={s.when}>
        {valid && <span className={s.mon}>{d.toLocaleDateString('en-GB', { month: 'short' })}</span>}
        {valid && <b className={s.day}>{d.getDate()}</b>}
        <span className={s.time}>{entry.appearanceTime || 'No time'}</span>
      </div>

      <div className={s.main}>
        <h3 className={s.title}><Link href={`${base}/${entry._id}`}>{entry.matterTitle}</Link></h3>
        <p className={s.meta}>
          <span><Building2 aria-hidden="true" />{entry.court}</span>
          {entry.matterRef && <span><Hash aria-hidden="true" /><code>{entry.matterRef}</code></span>}
        </p>
        <p className={s.who}>
          {by?.profilePhoto ? <img src={by.profilePhoto} alt="" /> : <i aria-hidden="true">{initials}</i>}
          <span><b>{creator(entry.createdBy)}</b>{when && <em> · {when}</em>}</span>
        </p>
      </div>

      <div className={s.side}>
        <span className={s.status} data-status={entry.status || 'scheduled'}>{STATUS_LABEL[entry.status] || entry.status || 'Scheduled'}</span>
        <span className={s.actions}>
          <Link href={`${base}/${entry._id}`} className={s.edit} aria-label={`Edit ${entry.matterTitle}`}><Pencil aria-hidden="true" /> <span>Edit</span></Link>
          <button type="button" onClick={remove} disabled={busy || disabled} className={s.del} aria-label={`Delete ${entry.matterTitle}`}><Trash2 aria-hidden="true" /></button>
        </span>
      </div>
      {error && <p className={s.error} role="alert">{error}</p>}
    </article>
  );
}
