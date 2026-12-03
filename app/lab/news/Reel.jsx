'use client';
import { useRef } from 'react';
import Link from 'next/link';
import { Tags, Topics, featured, fmt, href, rest } from './shared';
import s from './reel.module.css';

// One long row of big raised cards: scroll sideways or use the arrows. The featured story leads.
export default function Reel() {
  const track = useRef(null);
  const go = (dir) => track.current.scrollBy({ left: dir * Math.min(track.current.clientWidth * 0.8, 640), behavior: 'smooth' });
  const posts = [featured, ...rest];
  return (
    <section className={s.section}>
      <div className={s.bar}>
        <button type="button" onClick={() => go(-1)} aria-label="Previous stories">←</button>
        <button type="button" onClick={() => go(1)} aria-label="Next stories">→</button>
      </div>
      <div ref={track} className={s.track} tabIndex={0} role="region" aria-label="News stories">
        {posts.map((p) => (
          <article key={p._id} className={`${s.card} ${p === featured ? s.feat : ''}`}>
            <div className={s.photo}><img src={p.coverImage} alt="" loading={p === featured ? 'eager' : 'lazy'} /></div>
            <div className={s.body}>
              <p className={s.meta}>{p === featured && <b>Featured</b>}<time>{fmt(p)}</time></p>
              <h2><Link href={href(p)}>{p.title}</Link></h2>
              {p.excerpt && <p className={s.excerpt}>{p.excerpt}</p>}
              <Tags post={p} className={s.tags} />
              <span className={s.more}>Read More <i aria-hidden="true">→</i></span>
            </div>
          </article>
        ))}
      </div>
      <Topics className={s.topics} />
    </section>
  );
}
