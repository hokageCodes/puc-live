'use client';

import { useEffect, useMemo, useState } from 'react';
import { leaveApi } from '../../../utils/api';

export const DAY = 86400000;
const HIDDEN = ['rejected', 'cancelled', 'draft'];

// Leave dates are stored as date-only values at 00:00 UTC, so every day here is a UTC-midnight number.
export const utc = (y, m, d) => Date.UTC(y, m, d);
export const dayOf = (iso) => { const d = new Date(iso); return utc(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()); };
export const parts = (ms) => { const d = new Date(ms); return { y: d.getUTCFullYear(), m: d.getUTCMonth(), d: d.getUTCDate() }; };
export const todayMs = () => { const n = new Date(); return utc(n.getFullYear(), n.getMonth(), n.getDate()); };
export const fmt = (ms, o) => new Date(ms).toLocaleDateString('en-GB', { timeZone: 'UTC', ...o });
export const monthLabel = (y, m) => fmt(utc(y, m, 1), { month: 'long', year: 'numeric' });
export const rangeText = (s, e) => (s === e ? fmt(s, { day: 'numeric', month: 'short' }) : `${fmt(s, { day: 'numeric', month: 'short' })} – ${fmt(e, { day: 'numeric', month: 'short' })}`);
export const monthSpan = (y, m) => ({ from: utc(y, m, 1), to: utc(y, m + 1, 0), days: new Date(utc(y, m + 1, 0)).getUTCDate() });
export const overlaps = (ev, from, to) => ev.s <= to && ev.e >= from;
export const nDays = (ev) => Math.round((ev.e - ev.s) / DAY) + 1;

const TITLES = {
  staff: ['My leave calendar', 'See your upcoming absences at a glance.'],
  manager: ['Team calendar', "See your team's leave together, so overlaps show before you approve."],
  hr: ['Firm calendar', "Everyone's leave across the firm, approved and pending, grouped by team."],
};

// The calendar's data read into what the layouts draw, for the role looking at it: staff see their own leave, team leads and
// line managers their team's, HR the firm's. Also the filters, the month being looked at, and the overlaps ("clashes").
export default function useCalendar({ user, isAuthenticated }) {
  const [data, setData] = useState({ view: null, events: [], people: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [scope, setScope] = useState('all'); // all | mine
  const [dept, setDept] = useState('');
  const [team, setTeam] = useState('');
  const [status, setStatus] = useState('all'); // all | approved | pending
  const [q, setQ] = useState('');
  const [cursor, setCursor] = useState(() => { const t = parts(todayMs()); return { y: t.y, m: t.m }; });

  useEffect(() => {
    if (!isAuthenticated) return;
    (async () => {
      try {
        setError(null);
        const res = await leaveApi.getCalendarData();
        setData({ view: res.view || null, events: res.events || [], people: res.people || [] });
      } catch (err) {
        console.error('Error fetching calendar data:', err);
        setError('Failed to load calendar. Please refresh the page.');
      } finally {
        setLoading(false);
      }
    })();
  }, [isAuthenticated]);

  // An older backend sends no view; fall back on the roles.
  const view = data.view || ((user?.roles || []).includes('hr') ? 'hr' : (user?.roles || []).some((r) => ['teamLead', 'lineManager'].includes(r)) ? 'manager' : 'staff');
  const canTeam = view !== 'staff';

  const all = useMemo(() => Array.from(new Map(data.events.map((e) => [e.id, e])).values())
    .filter((e) => !HIDDEN.includes(e.status))
    .map((e) => {
      const own = e.type === 'own';
      const s = dayOf(e.startDate);
      return {
        id: e.id, own, s, e: Math.max(dayOf(e.endDate), s),
        who: own ? 'You' : e.staffName || 'Colleague', staffId: e.staffId || (own ? 'me' : e.staffName),
        label: e.leaveType || 'Leave',
        team: e.team || '', dept: e.department || '', office: e.office || '',
        pending: e.status?.startsWith('pending_') || e.status === 'submitted',
      };
    }), [data.events]);

  const people = useMemo(() => data.people.map((p) => ({ who: p.name, staffId: p.staffId || p.name, team: p.team || '', dept: p.department || '', office: p.office || '' })), [data.people]);

  const departments = useMemo(() => [...new Set([...people, ...all].map((x) => x.dept).filter(Boolean))].sort(), [people, all]);
  const teams = useMemo(() => [...new Set([...people, ...all].filter((x) => !dept || x.dept === dept).map((x) => x.team).filter(Boolean))].sort(), [people, all, dept]);

  const needle = q.trim().toLowerCase();
  const myName = `${user?.firstName || ''} ${user?.lastName || ''}`.toLowerCase();
  // Filters apply to everyone, you included: your leave only shows under a team or name when it belongs there.
  // ("Just me" ignores them, since it is only you.)
  const keep = (x) => scope === 'mine'
    || ((!dept || x.dept === dept) && (!team || x.team === team) && (!needle || (x.own ? `you ${myName}` : x.who.toLowerCase()).includes(needle)));
  const events = useMemo(() => all
    .filter((e) => (!canTeam ? e.own : scope === 'all' || e.own) && keep(e) && (status === 'all' || (status === 'pending') === e.pending))
    .sort((a, b) => a.s - b.s || b.e - a.e),
  // eslint-disable-next-line react-hooks/exhaustive-deps
  [all, canTeam, scope, dept, team, status, needle]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const roster = useMemo(() => (scope === 'mine' ? [] : people.filter(keep)), [people, scope, dept, team, needle]);

  // Which group a person sits in: HR sees teams, a manager sees "My team", and your own leave stands apart.
  const groupOf = (x) => (x.own ? 'You' : view === 'manager' ? 'My team' : x.team || 'No team');
  const subOf = (x) => (x.own || view === 'manager' ? '' : x.dept);

  const step = (n) => setCursor(({ y, m }) => { const d = parts(utc(y, m + n, 1)); return { y: d.y, m: d.m }; });
  const goToday = () => { const t = parts(todayMs()); setCursor({ y: t.y, m: t.m }); };

  // Days when two or more people of one group are out together, joined into ranges.
  const clashes = (from, to) => {
    const byGroup = new Map();
    events.filter((e) => overlaps(e, from, to) && !(view === 'hr' && e.own)).forEach((e) => {
      const g = groupOf(e);
      byGroup.set(g, [...(byGroup.get(g) || []), e]);
    });
    const out = [];
    byGroup.forEach((evs, group) => {
      let run = null;
      for (let t = from; t <= to; t += DAY) {
        const here = evs.filter((e) => overlaps(e, t, t));
        const names = [...new Set(here.map((e) => e.who))].sort();
        const key = names.length >= 2 ? names.join('|') : null;
        if (key && run && run.key === key && run.to === t - DAY) { run.to = t; run.pending ||= here.some((e) => e.pending); }
        else {
          if (run) out.push(run);
          run = key ? { group, key, names, from: t, to: t, pending: here.some((e) => e.pending) } : null;
        }
      }
      if (run) out.push(run);
    });
    return out.sort((a, b) => a.from - b.from);
  };

  const today = todayMs();
  // Out today follows the filters, so picking a team shows who is out from that team.
  const outToday = events.filter((e) => overlaps(e, today, today));

  return {
    view, canTeam, title: TITLES[view][0], lede: TITLES[view][1], loading, error,
    scope, setScope, dept, setDept, team, setTeam, status, setStatus, q, setQ, departments, teams,
    events, roster, groupOf, subOf, clashes, cursor, step, goToday, outToday,
  };
}
