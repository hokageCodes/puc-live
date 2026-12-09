'use client';

import { useEffect, useState } from 'react';
import { useLeaveAuth, useLeaveGuard } from '../../../components/leave/LeaveAuthContext';
import LeaveRequestModal from '../../../components/leave/LeaveRequestModal';
import Ledger from '../../../components/leave/requests/Ledger';
import { apiConfig, getHubAuthHeader, leaveApi } from '../../../utils/api';

const PAGE_SIZE = 10;

export default function LeaveRequestsClient() {
  const { status } = useLeaveAuth();
  const { isAuthenticated } = useLeaveGuard();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expanded, setExpanded] = useState({});
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [years, setYears] = useState([]); // [{ year, n }], newest first
  const [year, setYear] = useState('all');
  const [filter, setFilter] = useState('all'); // all | pending | approved | closed
  const [fetching, setFetching] = useState(false); // a refetch after the first load
  const [loaded, setLoaded] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [reloadKey, setReloadKey] = useState(0); // bump to refetch after creating a request
  const [withdrawing, setWithdrawing] = useState(null); // request id currently being withdrawn

  const isLoading = status === 'loading' || status === 'authenticating' || loading;

  const handleWithdraw = async (request) => {
    const approved = request.status === 'approved';
    const confirmMsg = approved
      ? 'Request to withdraw this approved leave? Your approver(s) and HR will be notified to confirm the withdrawal.'
      : 'Withdraw this request? It will be cancelled and the current approver notified.';
    if (typeof window !== 'undefined' && !window.confirm(confirmMsg)) return;

    let reason = '';
    if (typeof window !== 'undefined') {
      reason = window.prompt('Add a short reason (optional):', '') || '';
    }

    try {
      setWithdrawing(request._id);
      setError(null);
      await leaveApi.withdrawRequest(request._id, reason);
      setReloadKey((k) => k + 1);
    } catch (err) {
      setError(err?.message || 'Could not process the withdrawal. Please try again.');
    } finally {
      setWithdrawing(null);
    }
  };

  useEffect(() => {
    if (!isAuthenticated) return;

    const fetchRequests = async () => {
      try {
        if (loaded) setFetching(true); else setLoading(true);
        setError(null);
        // Fetch from the backend (absolute URL) with the session cookie. A relative
        // URL would hit the Next frontend, not the API, and omit credentials.
        const base = apiConfig.baseUrl.replace(/\/$/, '');
        const q = new URLSearchParams({ page: String(page), limit: String(PAGE_SIZE), sort: 'start', years: '1' });
        if (year !== 'all') q.set('year', String(year));
        if (filter !== 'all') q.set('status', filter);
        const res = await fetch(`${base}/api/leave/requests?${q}`, {
          cache: 'no-store',
          credentials: 'include',
          headers: { ...getHubAuthHeader() },
        });
        if (!res.ok) throw new Error(`Failed to load requests: ${res.status}`);
        const data = await res.json();
        setRequests(Array.isArray(data) ? data : []);
        const totalPagesHeader = res.headers.get('X-Total-Pages');
        setTotalPages(totalPagesHeader ? parseInt(totalPagesHeader, 10) : 1);
        setTotal(parseInt(res.headers.get('X-Total-Count') || '0', 10) || 0);
        const ys = res.headers.get('X-Years');
        if (ys !== null) setYears(ys.split(',').filter(Boolean).map((p) => { const [y, n] = p.split(':'); return { year: Number(y), n: Number(n) }; }));
        setLoaded(true);
      } catch (err) {
        console.error('Error fetching requests:', err);
        setError('Failed to load your leave requests. Please refresh the page.');
      } finally {
        setLoading(false);
        setFetching(false);
      }
    };

    fetchRequests();
    // `loaded` only picks the loading style, it must not refetch.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated, page, year, filter, reloadKey]);

  if (isLoading || !isAuthenticated) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="rounded-lg border border-slate-200 bg-slate-50 px-6 py-4 text-sm text-slate-600">
          Loading your request history…
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="rounded-lg border border-red-200 bg-red-50 px-6 py-4 text-sm text-red-600">
          {error}
        </div>
      </div>
    );
  }

  const r = {
    requests,
    page,
    totalPages,
    total,
    pageSize: PAGE_SIZE,
    setPage,
    years,
    year,
    setYear: (y) => { setYear(y); setPage(1); },
    filter,
    setFilter: (f) => { setFilter(f); setPage(1); },
    fetching,
    expanded,
    toggle: (id) => setExpanded((s) => ({ ...s, [id]: !s[id] })),
    withdraw: handleWithdraw,
    withdrawing,
    openModal: () => setModalOpen(true),
  };

  return (
    <>
      {/* The requests page is the Ledger layout. */}
      <Ledger r={r} />
      <LeaveRequestModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onCreated={() => {
          setModalOpen(false);
          setPage(1);
          setReloadKey((k) => k + 1);
        }}
      />
    </>
  );
}
