'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { apiConfig, getHubAuthHeader, leaveApi } from '../../../utils/api';

const MAX_ATTACHMENT_BYTES = 10 * 1024 * 1024; // matches the backend limit
export const ATTACHMENT_ACCEPT = '.pdf,.doc,.docx,.txt,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png';

const FALLBACK_TYPES = [
  { value: 'annual', label: 'Annual Leave', desc: 'Min. 14 days notice recommended.' },
  { value: 'sick', label: 'Sick Leave', desc: 'Attach medical report if applicable.' },
  { value: 'compassionate', label: 'Compassionate Leave', desc: 'Contact HR for extended periods.' },
  { value: 'study', label: 'Study Leave', desc: 'Requires HR approval and supporting documents.' },
];

export const COVERAGE = [
  { key: 'handover', label: 'Shared handover notes' },
  { key: 'delegated', label: 'Delegated to a colleague' },
  { key: 'pending', label: 'To be delegated' },
];

// All the state, checks and the submit of the new-request form, shared by every layout.
export default function useRequestForm({ onSuccess, onCancel }) {
  const [leaveType, setLeaveType] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [coverage, setCoverage] = useState('');
  const [handoverNotes, setHandoverNotes] = useState('');
  const [reason, setReason] = useState('');
  const [leaveAllowance, setLeaveAllowance] = useState(false);
  const [allowanceMonth, setAllowanceMonth] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [serverTypes, setServerTypes] = useState([]);
  const [balances, setBalances] = useState([]);
  const [file, setFile] = useState(null);

  useEffect(() => {
    let mounted = true;
    leaveApi.getLeaveTypes().then((t) => mounted && setServerTypes(Array.isArray(t) ? t : [])).catch(() => {});
    leaveApi.getMyBalances().then((b) => mounted && setBalances(Array.isArray(b) ? b : [])).catch(() => {});
    return () => { mounted = false; };
  }, []);

  const types = useMemo(
    () => (serverTypes.length ? serverTypes.map((t) => ({ value: t._id, label: t.name, desc: t.description || '' })) : FALLBACK_TYPES),
    [serverTypes]
  );
  const selected = types.find((t) => t.value === leaveType);

  // Days left for the chosen type, when the balances know it.
  const left = useMemo(() => {
    if (!selected) return null;
    const b = balances.find((x) => [x.type?.id, x.type?._id].includes(selected.value) || x.type?.name === selected.label);
    return b ? Math.max(b.allocated + b.carriedOver - b.used - b.pending, 0) : null;
  }, [balances, selected]);

  // Working days only (Mon–Fri), as the backend counts them.
  const workingDays = useMemo(() => {
    if (!startDate || !endDate) return 0;
    const a = new Date(startDate);
    const b = new Date(endDate);
    if (Number.isNaN(a.getTime()) || Number.isNaN(b.getTime()) || a > b) return 0;
    a.setUTCHours(0, 0, 0, 0);
    b.setUTCHours(0, 0, 0, 0);
    let n = 0;
    for (const c = new Date(a); c <= b; c.setUTCDate(c.getUTCDate() + 1)) {
      const day = c.getUTCDay();
      if (day !== 0 && day !== 6) n += 1;
    }
    return n;
  }, [startDate, endDate]);

  const months = useMemo(() => {
    const now = new Date();
    return Array.from({ length: 12 }, (_, i) => {
      const d = new Date(now.getFullYear(), now.getMonth() + i, 1);
      return { value: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`, label: d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }) };
    });
  }, []);

  const whenOk = !!leaveType && !!startDate && !!endDate && workingDays > 0;
  const whyOk = !!reason.trim();
  const extrasOk = !leaveAllowance || !!allowanceMonth;
  const isValid = whenOk && whyOk && extrasOk;

  const onFile = useCallback((e) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    if (f.size > MAX_ATTACHMENT_BYTES) { setError('File is too large. Maximum size is 10MB.'); return; }
    setError('');
    setFile(f);
  }, []);

  const submit = useCallback(async (event) => {
    event?.preventDefault();
    if (!isValid || isSubmitting) return;
    setError('');
    setSuccess(false);
    setIsSubmitting(true);
    try {
      const fd = new FormData();
      fd.append(serverTypes.length ? 'leaveTypeId' : 'leaveType', leaveType);
      fd.append('startDate', startDate);
      fd.append('endDate', endDate);
      if (coverage) fd.append('coveragePlan', coverage);
      if (handoverNotes) fd.append('handoverNotes', handoverNotes);
      fd.append('reason', reason);
      fd.append('leaveAllowance', leaveAllowance ? 'true' : 'false');
      if (leaveAllowance && allowanceMonth) fd.append('allowanceMonth', allowanceMonth);
      if (file) fd.append('attachment', file);
      const base = apiConfig.baseUrl.replace(/\/$/, '');
      const res = await fetch(`${base}/api/leave/requests`, { method: 'POST', credentials: 'include', headers: { ...getHubAuthHeader() }, body: fd });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || data?.error || 'Unable to save the request.');
      setSuccess(true);
      onSuccess?.(data);
    } catch (err) {
      console.error('Submit failed:', err);
      setError(err?.message || 'Unable to save the request right now. Please try again shortly.');
    } finally {
      setIsSubmitting(false);
    }
  }, [allowanceMonth, coverage, endDate, file, handoverNotes, isSubmitting, isValid, leaveAllowance, leaveType, onSuccess, reason, serverTypes, startDate]);

  return {
    types, selected, left, workingDays, months,
    leaveType, setLeaveType, startDate, setStartDate, endDate, setEndDate,
    coverage, setCoverage, handoverNotes, setHandoverNotes, reason, setReason,
    leaveAllowance, setLeaveAllowance: (on) => { setLeaveAllowance(on); if (!on) setAllowanceMonth(''); },
    allowanceMonth, setAllowanceMonth, file, setFile, onFile,
    whenOk, whyOk, extrasOk, isValid, isSubmitting, error, success, submit, onCancel,
  };
}
