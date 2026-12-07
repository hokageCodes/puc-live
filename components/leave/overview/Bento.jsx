'use client';

import Link from 'next/link';
import { ArrowRight, CalendarClock, CalendarDays, ChevronRight, ClipboardList, Mail, Plane } from 'lucide-react';
import s from './dash.module.css';

function Ring({ b }) {
  const r = 54;
  const c = 2 * Math.PI * r;
  const usedLen = b.total > 0 ? (c * b.used) / b.total : 0;
  const schedLen = b.total > 0 ? (c * b.upcoming) / b.total : 0;
  return (
    <div className={s.ring} role="img" aria-label={`${b.label}: ${b.remaining} of ${b.total} days left`}>
      <svg viewBox="0 0 140 140" aria-hidden="true">
        <circle cx="70" cy="70" r={r} className={s.rTrack} />
        {schedLen > 0 && <circle cx="70" cy="70" r={r} className={s.rSched} strokeDasharray={`${schedLen} ${c}`} strokeDashoffset={-usedLen} />}
        {usedLen > 0 && <circle cx="70" cy="70" r={r} className={s.rFill} strokeDasharray={`${usedLen} ${c}`} />}
      </svg>
      <div className={s.rText}><b>{b.remaining}</b><span>days left</span></div>
    </div>
  );
}

const ini = (name) => name.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase() || '?';

// The whole overview as one soft frame of white tiles in different sizes, filling the width.
export default function Bento({ d }) {
  const [first, ...rest] = d.balances;
  const hasPending = d.isApprover && d.pending.length > 0;
  const next = d.upcoming[0];
  const shorts = [
    { icon: CalendarClock, label: 'Calendar', href: `${d.basePath}/calendar` },
    { icon: ClipboardList, label: 'My requests', href: `${d.basePath}/requests` },
    { icon: Mail, label: 'Contact HR', href: 'mailto:hr@paulusoro.com', external: true },
  ];

  return (
    <div className={s.frame}>
      <div className={s.grid} data-pending={hasPending}>
        <section className={`${s.tile} ${s.hero}`}>
          <div>
            <h1 className={s.hello}>Welcome back{d.firstName ? `, ${d.firstName}` : ''}</h1>
            <p className={s.kicker}>Your balances and upcoming leave at a glance.</p>
          </div>

          {first ? (
            <>
              <div>
                <p className={s.kicker}>{first.label}</p>
                <p className={s.big}>
                  <span className={s.bigNum}>{first.remaining}</span>
                  <span className={s.bigOf}>days left of {first.total}</span>
                </p>
              </div>
              <div>
                <div className={s.seg} role="img" aria-label={`${first.used} used, ${first.upcoming} scheduled, ${first.remaining} left`}>
                  <i className={s.used} style={{ width: `${first.total ? (first.used / first.total) * 100 : 0}%` }} />
                  <i className={s.sched} style={{ width: `${first.total ? (first.upcoming / first.total) * 100 : 0}%` }} />
                </div>
                <p className={s.legend} style={{ marginTop: 12 }}>
                  <span><i style={{ background: 'var(--ink)' }} />Used <b>{first.used}</b></span>
                  <span><i style={{ background: 'var(--mint2)' }} />Scheduled <b>{first.upcoming}</b></span>
                  <span><i style={{ background: '#d9dfdb' }} />Left <b>{first.remaining}</b></span>
                </p>
              </div>
            </>
          ) : (
            <p className={s.empty}>No leave balances found. Contact HR if this is unexpected.</p>
          )}

          <div className={s.heroFoot}>
            <button type="button" onClick={d.openModal} className={s.pill} data-kind="solid"><CalendarDays aria-hidden="true" />Request leave</button>
            <Link href={`${d.basePath}/requests`} className={s.pill} data-kind="line">View history</Link>
            <span className={s.spacer} />
            <Link href={`${d.basePath}/requests`} className={`${s.go} ${s.heroGo}`} aria-label="Open my requests"><ArrowRight aria-hidden="true" /></Link>
          </div>
        </section>

        <section className={`${s.tile} ${s.feature}`}>
          <div className={s.fTop}>
            <span className={s.chip}>{next ? 'Next leave' : 'Upcoming'}</span>
            <Link href={`${d.basePath}/calendar`} className={s.go} style={{ background: 'rgb(255 255 255 / .18)' }} aria-label="Open calendar"><ArrowRight aria-hidden="true" /></Link>
          </div>
          {next ? (
            <div>
              <p className={s.fLabel}>{next.type}</p>
              <p className={s.fDate}>{next.dates}</p>
              <p className={s.fStatus} style={{ marginTop: 10 }}>{next.status}</p>
            </div>
          ) : (
            <div>
              <p className={s.fDate}>No upcoming leave on the books.</p>
              <p className={s.fType} style={{ marginTop: 8 }}>Request time off whenever you're ready.</p>
              <button type="button" onClick={d.openModal} className={s.pill} data-kind="white" style={{ marginTop: 12 }}><CalendarDays aria-hidden="true" />Request leave</button>
            </div>
          )}
          <div className={s.fRow}>
            <div className={s.fBox}><span>Booked</span><b>{d.upcoming.length}</b></div>
            <div className={s.fBox}><span>Awaiting approval</span><b>{d.ownPending}</b></div>
          </div>
        </section>

        {rest.length > 0 && (
          <div className={`${s.rings} ${s.ringsWrap}`}>
            {rest.map((b) => (
              <section key={b.key} className={`${s.tile} ${s.ringTile}`}>
                <div className={s.tileHead}>
                  <h2 className={s.tileTitle}><span className={s.ico}><Plane aria-hidden="true" /></span>{b.label}</h2>
                </div>
                <Ring b={b} />
                <p className={s.rStats}><span>Used <b>{b.used}</b></span><span>Scheduled <b>{b.upcoming}</b></span><span>of <b>{b.total}</b></span></p>
              </section>
            ))}
          </div>
        )}

        <nav className={`${s.tile} ${s.shorts}`} aria-label="Shortcuts">
          <div className={s.tileHead}><h2 className={s.tileTitle}>Shortcuts</h2></div>
          {shorts.map(({ icon: Icon, label, href, external }) => {
            const inner = (<><span className={s.ico}><Icon aria-hidden="true" /></span><span className={s.name}>{label}</span><ChevronRight className={s.chev} aria-hidden="true" /></>);
            return external
              ? <a key={label} href={href} className={s.short}>{inner}</a>
              : <Link key={label} href={href} className={s.short}>{inner}</Link>;
          })}
        </nav>

        <section className={`${s.tile} ${s.upcoming}`}>
          <div className={s.tileHead}>
            <h2 className={s.tileTitle}>Upcoming leave</h2>
            <Link href={`${d.basePath}/calendar`} className={s.go} aria-label="Open calendar"><ArrowRight aria-hidden="true" /></Link>
          </div>
          <p className={s.sub}>Approved and pending days off scheduled over the next 30 days.</p>
          {d.upcoming.length === 0 ? (
            <p className={s.empty}>No upcoming leave on the books. Request time off whenever you're ready.</p>
          ) : (
            <ul className={s.list}>
              {d.upcoming.map((item) => (
                <li key={item.id} className={s.row}>
                  <span className={s.date} aria-hidden="true"><b>{item.day}</b><span>{item.month}</span></span>
                  <div className={s.body}>
                    <p className={s.name}>{item.type}</p>
                    <p className={s.sub}>{item.dates}</p>
                    <span className={s.tag} data-tone={item.status === 'Approved' ? undefined : 'wait'}>{item.status}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className={`${s.tile} ${s.activity}`}>
          <div className={s.tileHead}><h2 className={s.tileTitle}>Latest activity</h2></div>
          {d.activity.length === 0 ? (
            <p className={s.empty}>No recent activity</p>
          ) : (
            <ul className={s.list}>
              {d.activity.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.id} className={s.row}>
                    <span className={s.avatar}><Icon aria-hidden="true" /></span>
                    <div className={s.body}><p className={s.name}>{item.label}</p></div>
                    <span className={s.time}>{item.meta}</span>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {hasPending && (
          <section className={`${s.tile} ${s.pending}`}>
            <div className={s.tileHead}>
              <h2 className={s.tileTitle}>Pending approvals</h2>
              <Link href={`${d.basePath}/approvals`} className={s.go} aria-label="Manage all approvals"><ArrowRight aria-hidden="true" /></Link>
            </div>
            <p className={s.sub}>Requests waiting for your review. Approve promptly to keep the workflow moving.</p>
            <ul className={s.list}>
              {d.pending.map((item) => (
                <li key={item.id} className={s.row}>
                  <span className={s.avatar} aria-hidden="true">{ini(item.staff)}</span>
                  <div className={s.body}>
                    <p className={s.name}>{item.staff}</p>
                    <p className={s.sub}>{item.type} · {item.dates}</p>
                    <p className={s.tag} data-tone="wait" style={{ marginTop: 4 }}>{item.stage}</p>
                  </div>
                  <span className={s.time}>{item.waiting}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
