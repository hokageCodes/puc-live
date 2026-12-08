'use client';

import Link from 'next/link';
import { ArrowRight, CalendarClock, CalendarDays, ClipboardList, Mail } from 'lucide-react';
import s from './mood.module.css';

const TONES = ['deep', 'mint', 'sand', 'leaf'];
const pct = (n, total) => (total > 0 ? Math.min((n / total) * 100, 100) : 0);

// A pinboard: leave types as paint chips, the next leave as a polaroid, what needs you as a sticky note.
export default function Mood({ d }) {
  const next = d.upcoming[0];
  const hasPending = d.isApprover && d.pending.length > 0;
  const startsIn = next ? (next.startsIn <= 0 ? 'Today' : next.startsIn === 1 ? 'Tomorrow' : `In ${next.startsIn} days`) : '';
  const pins = [
    { icon: CalendarClock, label: 'Calendar', href: `${d.basePath}/calendar` },
    { icon: ClipboardList, label: 'My requests', href: `${d.basePath}/requests` },
    { icon: Mail, label: 'Contact HR', href: 'mailto:hr@paulusoro.com', external: true },
  ];
  const month = new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });

  return (
    <div className={s.root}>
      <div className={s.board}>
        <div className={s.grid}>
          <header className={s.titleBlock}>
            <span className={s.tag}>Leave Portal · {month}</span>
            <h1 className={s.h1}>Welcome back{d.firstName ? <>, <span className={s.mark}>{d.firstName}</span></> : ''}</h1>
            <p className={s.lede}>Your balances and upcoming leave at a glance.</p>
            <div className={s.actions}>
              <button type="button" onClick={d.openModal} className={s.btn}><CalendarDays aria-hidden="true" />Request leave</button>
              <Link href={`${d.basePath}/requests`} className={s.ghost}>View history</Link>
            </div>
          </header>

          <nav className={`${s.pins} ${s.pinsBlock}`} aria-label="Shortcuts">
            {pins.map(({ icon: Icon, label, href, external }) => {
              const inner = (<><span className={s.pinHead}><Icon aria-hidden="true" /></span>{label}</>);
              return external ? <a key={label} href={href} className={s.pin}>{inner}</a> : <Link key={label} href={href} className={s.pin}>{inner}</Link>;
            })}
          </nav>

          <section className={s.chips} aria-label="Leave balances">
            {d.balances.length === 0 ? (
              <p style={{ gridColumn: '1 / -1', color: 'var(--muted)' }}>No leave balances found. Contact HR if this is unexpected.</p>
            ) : d.balances.map((b, i) => (
              <article key={b.key} className={`${s.chip} ${s.taped}`} style={{ animationDelay: `${i * 0.08}s`, '--tape': `${i % 2 ? 3 : -4}deg` }}>
                <div className={s.swatch} data-tone={TONES[i % TONES.length]}>
                  <span className={s.hole} aria-hidden="true" />
                  <span className={s.code} aria-hidden="true">LV-{String(i + 1).padStart(2, '0')}</span>
                  <span className={s.sNum}>{b.remaining}</span>
                  <span className={s.sLab}>days left</span>
                </div>
                <div className={s.cap}>
                  <p className={s.cName}>{b.label}</p>
                  <div className={s.cBar} role="img" aria-label={`${b.label}: ${b.used} used, ${b.upcoming} scheduled, ${b.remaining} left of ${b.total}`}>
                    <i className={s.used} style={{ width: `${pct(b.used, b.total)}%` }} />
                    <i className={s.sched} style={{ width: `${pct(b.upcoming, b.total)}%` }} />
                  </div>
                  <p className={s.cNums}>Used <b>{b.used}</b> · Scheduled <b>{b.upcoming}</b> · of <b>{b.total}</b></p>
                </div>
              </article>
            ))}
          </section>

          <div className={s.polaroidWrap}>
            <article className={`${s.polaroid} ${s.taped}`}>
              <div className={s.shot}>
                <p className={s.shEy}>{next ? 'Next leave' : 'Upcoming'}</p>
                {next ? (
                  <>
                    <p className={s.shIn}>{startsIn}</p>
                    <p className={s.shWhen}>{next.dates}</p>
                    <span className={s.status}>{next.status}</span>
                  </>
                ) : (
                  <>
                    <p className={s.shIn}>Nothing booked</p>
                    <p className={s.shWhen}>No upcoming leave on the books. Request time off whenever you're ready.</p>
                    <div><button type="button" onClick={d.openModal} className={`${s.btn} ${s.white}`}><CalendarDays aria-hidden="true" />Request leave</button></div>
                  </>
                )}
                <div className={s.film}>
                  <div className={s.cells} role="img" aria-label={`Leave booked on ${d.booked.filter(Boolean).length} of the next 30 days`}>
                    {d.booked.map((on, i) => <i key={i} data-on={on} data-today={i === 0} />)}
                  </div>
                  <p className={s.filmText}><span>Today</span><span>Next 30 days</span></p>
                </div>
              </div>
              <p className={s.caption}>{next ? next.type : 'Plan a break'}<small>{next ? 'Your next day off' : 'Request leave to see it here'}</small></p>
            </article>
          </div>

          <div className={s.stickyWrap}>
            {hasPending ? (
              <article className={`${s.sticky} ${s.taped}`}>
                <h2 className={s.stTitle}>Waiting on you<span className={s.stamp}>{d.pending.length}</span></h2>
                <p className={s.stSub}>Requests waiting for your review. Approve promptly to keep the workflow moving.</p>
                <ul className={s.noteList}>
                  {d.pending.map((item) => (
                    <li key={item.id} className={s.noteRow}>
                      <div>
                        <p className={s.nName}>{item.staff}</p>
                        <p className={s.nMeta}>{item.type} · {item.dates}</p>
                        <span className={s.nTag}>{item.stage}</span>
                      </div>
                      <span className={s.nTime}>{item.waiting}</span>
                    </li>
                  ))}
                </ul>
                <Link href={`${d.basePath}/approvals`} className={s.more}>Manage all<ArrowRight aria-hidden="true" /></Link>
              </article>
            ) : (
              <article className={`${s.sticky} ${s.taped}`}>
                <h2 className={s.stTitle}>Nothing waiting</h2>
                <p className={s.stSub}>You have no requests to review. New ones will land here.</p>
                <Link href={`${d.basePath}/calendar`} className={s.more}>Open calendar<ArrowRight aria-hidden="true" /></Link>
              </article>
            )}
          </div>

          <section className={s.upWrap}>
            <h2 className={s.secTitle}>Upcoming leave</h2>
            <p className={s.secSub}>Approved and pending days off scheduled over the next 30 days.</p>
            {d.upcoming.length === 0 ? (
              <p className={s.secSub} style={{ marginTop: 16 }}>No upcoming leave on the books. Request time off whenever you're ready.</p>
            ) : (
              <ul className={s.tickets}>
                {d.upcoming.map((item, i) => (
                  <li key={item.id} className={s.ticket} style={{ animationDelay: `${0.1 * i}s` }}>
                    <div className={s.tDate}><b>{item.day}</b><span>{item.month}</span></div>
                    <div className={s.tBody}>
                      <p className={s.tName}>{item.type}</p>
                      <p className={s.tMeta}>{item.dates}</p>
                      <span className={s.tTag} data-tone={item.status === 'Approved' ? undefined : 'wait'}>{item.status}</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className={`${s.index} ${s.taped} ${s.idxWrap}`}>
            <h2 className={s.iTitle}>Latest activity</h2>
            {d.activity.length === 0 ? (
              <p className={s.iRow}>No recent activity</p>
            ) : (
              <ul className={s.iList}>
                {d.activity.map((item) => (
                  <li key={item.id} className={s.iRow}><span>{item.label}</span><span className={s.iTime}>{item.meta}</span></li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
