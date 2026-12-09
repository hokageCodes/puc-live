'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { DAY, fmt, monthLabel, monthSpan, nDays, overlaps, rangeText, todayMs } from './useCalendar';
import s from './calendar.module.css';

const label = (ev) => (ev.own ? ev.label : `${ev.who} · ${ev.label}`);
const title = (ev) => `${ev.who} · ${ev.label} · ${rangeText(ev.s, ev.e)}${ev.pending ? ' (pending)' : ''}`;
const heat = (n) => (n === 0 ? 0 : n === 1 ? 1 : n <= 3 ? 2 : n <= 6 ? 3 : 4);

// The people on leave, one row each. For HR and managers they come under their team's name.
function List({ c, events, grouped, empty }) {
  if (events.length === 0) return <p className={s.none}>{empty}</p>;
  const row = (ev) => (
    <li key={ev.id}>
      <span className={s.chip} data-own={ev.own} aria-hidden="true"><b>{fmt(ev.s, { day: 'numeric' })}</b>{fmt(ev.s, { month: 'short' })}</span>
      <span className={s.listText}><span>{ev.who}</span><small>{ev.label} · {rangeText(ev.s, ev.e)} · {nDays(ev)} {nDays(ev) === 1 ? 'day' : 'days'}</small></span>
      <span className={s.state} data-pending={ev.pending}>{ev.pending ? 'Pending' : 'Approved'}</span>
    </li>
  );
  if (!grouped) return <ul className={s.list}>{events.map(row)}</ul>;
  const groups = [];
  events.forEach((ev) => {
    const g = c.groupOf(ev);
    const found = groups.find((x) => x.g === g);
    if (found) found.items.push(ev); else groups.push({ g, sub: c.subOf(ev), items: [ev] });
  });
  groups.sort((a, b) => (a.g === 'You' ? -1 : b.g === 'You' ? 1 : a.g.localeCompare(b.g)));
  return groups.map((g) => (
    <div key={g.g} className={s.group}>
      <h3 className={s.groupHead}>{g.g}{g.sub ? <small>{g.sub}</small> : null}<b>{new Set(g.items.map((e) => e.who)).size}</b></h3>
      <ul className={s.list}>{g.items.map(row)}</ul>
    </div>
  ));
}

function Stat({ n, name, warn }) {
  return <p className={s.stat} data-warn={warn}><b>{n}</b><span>{name}</span></p>;
}

// The leave calendar, as a month grid. What it holds depends on who is looking: staff see their own leave, team leads and line
// managers their team's, HR the whole firm grouped by team. Overlaps in a team are called out.
export default function Calendar({ c }) {
  const { y, m } = c.cursor;
  const { from, to, days } = monthSpan(y, m);
  const lead = (new Date(from).getUTCDay() + 6) % 7;
  const weeks = Math.ceil((lead + days) / 7);
  const gridStart = from - lead * DAY;
  const today = todayMs();
  const [sel, setSel] = useState(null);
  // Team and firm views show how many are out each day; the names come in the list under the month. Staff see their own bars.
  const dense = c.canTeam;

  const day = sel !== null && sel >= from && sel <= to ? sel : null;
  const monthEvents = c.events.filter((e) => overlaps(e, from, to));
  const shown = day === null ? monthEvents : monthEvents.filter((e) => overlaps(e, day, day));
  const clashes = c.canTeam ? c.clashes(from, to) : [];
  const names = [...new Set(c.outToday.map((e) => e.who))];
  const peopleOut = new Set(monthEvents.map((e) => e.staffId)).size;
  const pendingN = monthEvents.filter((e) => e.pending).length;

  return (
    <div className={s.stage}>
      <header className={s.head}>
        <div className={s.grow}>
          <p className={s.eyebrow}>Calendar</p>
          <h1 className={s.h1}>{c.title}</h1>
          <p className={s.lede}>{c.lede}</p>
        </div>
        <p className={s.today} aria-live="polite"><b>Out today</b>{names.length ? names.join(', ') : 'No one'}</p>
      </header>

      {c.canTeam && (
        <div className={s.stats}>
          <Stat n={names.length} name="out today" />
          <Stat n={peopleOut} name={`${peopleOut === 1 ? 'person' : 'people'} out this month`} />
          <Stat n={pendingN} name="waiting on approval" />
          <Stat n={clashes.length} name={clashes.length === 1 ? 'overlap' : 'overlaps'} warn={clashes.length > 0} />
        </div>
      )}

      <div className={s.bar}>
        <div className={s.nav}>
          <button type="button" onClick={() => c.step(-1)} aria-label="Previous month"><ChevronLeft aria-hidden="true" /></button>
          <h2 className={s.month}>{monthLabel(y, m)}</h2>
          <button type="button" onClick={() => c.step(1)} aria-label="Next month"><ChevronRight aria-hidden="true" /></button>
          <button type="button" className={s.todayBtn} onClick={c.goToday}>Today</button>
        </div>
        {c.canTeam && (
          <div className={s.chips} role="group" aria-label="Whose leave">
            <button type="button" aria-pressed={c.scope === 'all'} onClick={() => c.setScope('all')}>{c.view === 'hr' ? 'Everyone' : 'My team'}</button>
            <button type="button" aria-pressed={c.scope === 'mine'} onClick={() => c.setScope('mine')}>Just me</button>
          </div>
        )}
      </div>

      {c.canTeam && (
        <div className={s.filters}>
          {c.view === 'hr' && (
            <>
              <select value={c.dept} onChange={(e) => { c.setDept(e.target.value); c.setTeam(''); }} aria-label="Department" className={s.select}>
                <option value="">All departments</option>
                {c.departments.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
              <select value={c.team} onChange={(e) => c.setTeam(e.target.value)} aria-label="Team" className={s.select}>
                <option value="">All teams</option>
                {c.teams.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </>
          )}
          <input type="search" value={c.q} onChange={(e) => c.setQ(e.target.value)} placeholder="Search a name" aria-label="Search a name" className={s.search} />
          <div className={s.chips} role="group" aria-label="Status">
            {[['all', 'All'], ['approved', 'Approved'], ['pending', 'Pending']].map(([k, n]) => (
              <button key={k} type="button" aria-pressed={c.status === k} onClick={() => c.setStatus(k)}>{n}</button>
            ))}
          </div>
        </div>
      )}

      <p className={s.key} aria-hidden="true">
        {dense ? <span>The number in a day is how many people are out.</span> : (
          <>
            <span><i data-own="true" />You</span>
            {c.canTeam && <span><i />Team</span>}
            <span><i data-own="true" data-pending="true" />Pending approval</span>
          </>
        )}
      </p>

      {clashes.length > 0 && (
        <section className={`${s.paper} ${s.clashes}`} aria-label="Overlaps this month">
          <p className={s.eyebrow}>Overlaps this month</p>
          <ul>
            {clashes.slice(0, 8).map((k) => (
              <li key={`${k.group}-${k.key}-${k.from}`}>
                <b>{k.names.join(' and ')}</b>
                <span>{c.view === 'hr' ? `${k.group} · ` : ''}both out {rangeText(k.from, k.to)}</span>
                {k.pending ? <em>pending</em> : null}
              </li>
            ))}
          </ul>
          {clashes.length > 8 ? <p className={s.fine}>and {clashes.length - 8} more</p> : null}
        </section>
      )}

      <section className={s.paper}>
        <div className={s.dow} aria-hidden="true">{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => <span key={d}>{d}</span>)}</div>
        {Array.from({ length: weeks }, (_, w) => {
          const ws = gridStart + w * 7 * DAY;
          const we = ws + 6 * DAY;
          const evs = c.events.filter((e) => overlaps(e, ws, we));
          const lanes = [];
          const bars = dense ? [] : evs.map((ev) => {
            const a = Math.max(ev.s, ws);
            let lane = lanes.findIndex((end) => end < a);
            if (lane === -1) { lane = lanes.length; lanes.push(0); }
            lanes[lane] = Math.min(ev.e, we);
            return { ev, lane, from: (a - ws) / DAY + 1, to: (Math.min(ev.e, we) - ws) / DAY + 1 };
          });
          const rows = Math.max(lanes.length, 1);
          return (
            <div key={w} className={s.week} style={{ gridTemplateRows: `auto repeat(${rows}, 26px)` }}>
              {Array.from({ length: 7 }, (_, i) => {
                const t = ws + i * DAY;
                const here = evs.filter((e) => overlaps(e, t, t));
                const count = new Set(here.map((e) => e.staffId)).size;
                return (
                  <button
                    key={i} type="button" className={s.cell}
                    style={{ gridColumn: i + 1, gridRow: `1 / span ${rows + 1}` }}
                    data-out={t < from || t > to} data-today={t === today} data-sel={t === day} data-heat={dense ? heat(count) : 0}
                    onClick={() => setSel(t === day ? null : t)}
                    aria-label={`${fmt(t, { weekday: 'long', day: 'numeric', month: 'long' })}${count ? `, ${count} on leave` : ''}`}
                  >
                    <span className={s.num}>{fmt(t, { day: 'numeric' })}</span>
                    {dense && count > 0 ? <span className={s.count}>{count}<small> out</small></span> : null}
                    <span className={s.dots} aria-hidden="true">{here.slice(0, 4).map((e) => <i key={e.id} data-own={e.own} data-pending={e.pending} />)}</span>
                  </button>
                );
              })}
              {bars.map(({ ev, lane, from: a, to: b }) => (
                <span
                  key={ev.id} className={s.bar_} title={title(ev)}
                  style={{ gridColumn: `${a} / ${b + 1}`, gridRow: lane + 2 }}
                  data-own={ev.own} data-pending={ev.pending} data-cs={ev.s < ws} data-ce={ev.e > we}
                >{label(ev)}</span>
              ))}
            </div>
          );
        })}
      </section>

      <section className={s.paper}>
        <p className={s.eyebrow}>{day === null ? 'This month' : fmt(day, { weekday: 'long', day: 'numeric', month: 'long' })}</p>
        {day !== null && <button type="button" className={s.link} onClick={() => setSel(null)}>Show the whole month</button>}
        <List c={c} events={shown} grouped={c.canTeam} empty={day === null ? 'No leave this month.' : 'No one is on leave this day.'} />
      </section>
    </div>
  );
}
