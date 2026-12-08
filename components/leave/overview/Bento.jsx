'use client';

import Link from 'next/link';
import { ArrowRight, CalendarClock, CalendarDays, ClipboardList, ListChecks, Mail, Plane } from 'lucide-react';
import s from './dash.module.css';

const ini = (name) => name.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase() || '?';
const TONES = ['deep', 'mint', 'sand', 'leaf'];

function Ring({ b }) {
  const r = 54;
  const c = 2 * Math.PI * r;
  const used = b.total > 0 ? (c * b.used) / b.total : 0;
  const sched = b.total > 0 ? (c * b.upcoming) / b.total : 0;
  return (
    <div className={s.ring} role="img" aria-label={`${b.label}: ${b.remaining} of ${b.total} days left`}>
      <svg viewBox="0 0 140 140" aria-hidden="true">
        <circle cx="70" cy="70" r={r} className={s.rTrack} />
        {sched > 0 && <circle cx="70" cy="70" r={r} className={s.rSched} strokeDasharray={`${sched} ${c}`} strokeDashoffset={-used} />}
        {used > 0 && <circle cx="70" cy="70" r={r} className={s.rUsed} strokeDasharray={`${used} ${c}`} />}
      </svg>
      <div className={s.rText}><b>{b.remaining}</b><span>days left</span></div>
    </div>
  );
}

// Each leave type is a coloured card; the rest sit on raised tiles around them.
export default function Bento({ d }) {
  const next = d.upcoming[0];
  const hasPending = d.isApprover && d.pending.length > 0;
  const shorts = [
    { icon: CalendarClock, label: 'Calendar', href: `${d.basePath}/calendar` },
    { icon: ClipboardList, label: 'My requests', href: `${d.basePath}/requests` },
    { icon: Mail, label: 'Contact HR', href: 'mailto:hr@paulusoro.com', external: true },
  ];
  const startsIn = next ? (next.startsIn <= 0 ? 'Today' : next.startsIn === 1 ? 'Tomorrow' : `In ${next.startsIn} days`) : '';

  const ShortcutLinks = (
    <div className={s.shorts}>
      {shorts.map(({ icon: Icon, label, href, external }) => {
        const inner = (<><span className={s.badge}><Icon aria-hidden="true" /></span>{label}</>);
        return external
          ? <a key={label} href={href} className={s.short}>{inner}</a>
          : <Link key={label} href={href} className={s.short}>{inner}</Link>;
      })}
    </div>
  );

  return (
    <div className={`${s.root} ${s.page}`}>
      <div className={s.grid} data-pending={hasPending}>
        <header className={s.top}>
          <div>
            <p className={s.eyebrow}>Leave Portal</p>
            <h1 className={s.hello}>Welcome back{d.firstName ? `, ${d.firstName}` : ''}</h1>
            <p className={s.sub} style={{ marginTop: 6 }}>Your balances and upcoming leave at a glance.</p>
          </div>
          <div className={s.actions}>
            <button type="button" onClick={d.openModal} className={s.btn}><CalendarDays aria-hidden="true" />Request leave</button>
            <Link href={`${d.basePath}/requests`} className={s.ghost}>View history</Link>
          </div>
        </header>

        <section className={s.cards} aria-label="Leave balances">
          {d.balances.length === 0 ? (
            <p className={s.empty} style={{ gridColumn: '1 / -1' }}>No leave balances found. Contact HR if this is unexpected.</p>
          ) : d.balances.map((b, i) => (
            <article key={b.key} className={s.lcard} data-tone={TONES[i % TONES.length]} style={{ animationDelay: `${i * 0.07}s` }}>
              <div className={s.lTop}>
                <span className={s.lName}>{b.label}</span>
                <span className={s.lIcon}><Plane aria-hidden="true" /></span>
              </div>
              <div className={s.ringWrap}><Ring b={b} /></div>
              <div className={s.mini}>
                <div><b>{b.used}</b><span>Used</span></div>
                <div><b>{b.upcoming}</b><span>Booked</span></div>
                <div><b>{b.total}</b><span>Total</span></div>
              </div>
            </article>
          ))}
        </section>

        <section className={`${s.tile} ${s.next}`} style={{ animationDelay: '.15s' }}>
          <p className={s.nextEyebrow}>{next ? 'Next leave' : 'Upcoming'}</p>
          {next ? (
            <>
              <p className={s.in}>{startsIn}</p>
              <p className={s.when}>{next.dates}</p>
              <p className={s.what}>{next.type}<span className={s.status}>{next.status}</span></p>
            </>
          ) : (
            <>
              <p className={s.in}>Nothing booked</p>
              <p className={s.when}>No upcoming leave on the books. Request time off whenever you're ready.</p>
              <div><button type="button" onClick={d.openModal} className={`${s.btn} ${s.white}`}><CalendarDays aria-hidden="true" />Request leave</button></div>
            </>
          )}
          <div className={s.strip}>
            <div className={s.cells} role="img" aria-label={`Leave booked on ${d.booked.filter(Boolean).length} of the next 30 days`}>
              {d.booked.map((on, i) => <i key={i} data-on={on} data-today={i === 0} />)}
            </div>
            <p className={s.stripText}><span>Today</span><span>Next 30 days</span></p>
          </div>
        </section>

        <div className={s.right}>
          {hasPending ? (
            <section className={`${s.tile} ${s.wait}`} style={{ animationDelay: '.2s', height: '100%' }}>
              <div className={s.head}>
                <h2 className={s.title}><span className={s.badge}><ListChecks aria-hidden="true" /></span>Waiting on you<span className={s.count}>{d.pending.length}</span></h2>
                <Link href={`${d.basePath}/approvals`} className={s.go} aria-label="Manage all approvals"><ArrowRight aria-hidden="true" /></Link>
              </div>
              <p className={s.sub}>Requests waiting for your review. Approve promptly to keep the workflow moving.</p>
              <ul className={s.list} style={{ marginTop: 6 }}>
                {d.pending.map((item) => (
                  <li key={item.id} className={s.row}>
                    <span className={s.ava} aria-hidden="true">{ini(item.staff)}</span>
                    <div className={s.body}>
                      <p className={s.name}>{item.staff}</p>
                      <p className={s.meta}>{item.type} · {item.dates}</p>
                      <span className={s.tag} data-tone="wait">{item.stage}</span>
                    </div>
                    <span className={s.time}>{item.waiting}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : (
            <section className={`${s.tile}`} style={{ animationDelay: '.2s', height: '100%' }}>
              <div className={s.head}><h2 className={s.title}>Shortcuts</h2></div>
              {ShortcutLinks}
            </section>
          )}
        </div>

        <section className={`${s.tile} ${s.upcoming}`} style={{ animationDelay: '.25s' }}>
          <div className={s.head}>
            <h2 className={s.title}><span className={s.badge}><CalendarDays aria-hidden="true" /></span>Upcoming leave</h2>
            <Link href={`${d.basePath}/calendar`} className={s.go} aria-label="Open calendar"><ArrowRight aria-hidden="true" /></Link>
          </div>
          <p className={s.sub}>Approved and pending days off scheduled over the next 30 days.</p>
          {d.upcoming.length === 0 ? (
            <p className={s.empty}>No upcoming leave on the books. Request time off whenever you're ready.</p>
          ) : (
            <ul className={s.list} style={{ marginTop: 8 }}>
              {d.upcoming.map((item) => (
                <li key={item.id} className={s.row}>
                  <span className={s.date} aria-hidden="true"><b>{item.day}</b><span>{item.month}</span></span>
                  <div className={s.body}>
                    <p className={s.name}>{item.type}</p>
                    <p className={s.meta}>{item.dates}</p>
                    <span className={s.tag} data-tone={item.status === 'Approved' ? undefined : 'wait'}>{item.status}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className={`${s.tile} ${s.activity}`} style={{ animationDelay: '.3s' }}>
          <div className={s.head}><h2 className={s.title}>Latest activity</h2></div>
          {d.activity.length === 0 ? (
            <p className={s.empty}>No recent activity</p>
          ) : (
            <ul className={s.list}>
              {d.activity.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.id} className={s.row}>
                    <span className={s.ava}><Icon aria-hidden="true" /></span>
                    <div className={s.body}><p className={s.name}>{item.label}</p></div>
                    <span className={s.time}>{item.meta}</span>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {hasPending && (
          <section className={`${s.tile} ${s.shortsTile}`} style={{ animationDelay: '.35s' }}>
            <div className={s.head}><h2 className={s.title}>Shortcuts</h2></div>
            {ShortcutLinks}
          </section>
        )}
      </div>
    </div>
  );
}
