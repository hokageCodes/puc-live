'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLeaveAuth, useLeaveGuard } from '../../components/leave/LeaveAuthContext';
import { diaryApi } from '../../utils/api';
import Week from '../../components/diary/main/Week';
import { byTime } from '../../components/diary/main/entries';

const toDayKey = (value) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export default function DiaryPage() {
  const { isAuthenticated } = useLeaveGuard({
    preserveNext: true,
    loginPath: '/diary/login',
  });
  const { status } = useLeaveAuth();
  const [entries, setEntries] = useState([]);
  const [entriesLoading, setEntriesLoading] = useState(true);
  const [error, setError] = useState('');
  const [visibleMonth, setVisibleMonth] = useState(() => new Date());
  const [selectedDayKey, setSelectedDayKey] = useState(() => toDayKey(new Date()));

  useEffect(() => {
    if (!isAuthenticated) {
      setEntriesLoading(false);
      return;
    }
    let cancelled = false;
    const run = async () => {
      setEntriesLoading(true);
      setError('');
      try {
        const data = await diaryApi.listEntries();
        if (cancelled) return;
        if (Array.isArray(data)) {
          setEntries(data);
        } else {
          setEntries(Array.isArray(data?.entries) ? data.entries : []);
        }
      } catch (err) {
        if (cancelled) return;
        setError(err?.message || 'Failed to load diary entries.');
      } finally {
        if (!cancelled) setEntriesLoading(false);
      }
    };
    run();
    return () => {
      cancelled = true;
    };
  }, [isAuthenticated]);

  const groupedByDay = useMemo(() => {
    return entries.reduce((acc, item) => {
      const key = toDayKey(item.appearanceDate);
      acc[key] = acc[key] || [];
      acc[key].push(item);
      return acc;
    }, {});
  }, [entries]);

  const handleEntryRemoved = useCallback((removedId) => {
    setEntries((prev) => prev.filter((e) => String(e._id) !== String(removedId)));
  }, []);

  if (status === 'loading' || status === 'authenticating' || !isAuthenticated) {
    return (
      <div className="flex min-h-0 flex-1 items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-8 text-sm text-slate-600 shadow-sm">
        Loading diary...
      </div>
    );
  }

  return (
    <Week
      p={{
      entries,
      byDay: groupedByDay,
      selected: [...(groupedByDay[selectedDayKey] ?? [])].sort(byTime),
      hasAny: entries.length > 0,
      loading: entriesLoading,
      error,
      selectedKey: selectedDayKey,
      setSelectedKey: setSelectedDayKey,
      visibleMonth,
      setVisibleMonth,
      onRemoved: handleEntryRemoved,
      }}
    />
  );
}
