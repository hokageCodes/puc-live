import Link from 'next/link';
import { Tags, Topics, fmt, href, featured, sorted } from './shared';
import s from './archive.module.css';

// Stories grouped by year. Each year's number stays pinned on the left while its stories scroll by.
const byYear = sorted.reduce((acc, p) => {
  const y = new Date(p.publishedAt || p.createdAt).getFullYear();
  (acc[y] ||= []).push(p);
  return acc;
}, {});
const years = Object.keys(byYear).sort((a, b) => b - a);

export default function Archive() {
  return (
    <section className={s.section}>
      {years.map((y) => (
        <div key={y} className={s.year}>
          <h2>{y}</h2>
          <div className={s.cards}>
            {byYear[y].map((p) => (
              <article key={p._id} className={`${s.card} ${p === featured ? s.feat : ''}`}>
                <div className={s.photo}><img src={p.coverImage} alt="" loading="lazy" /></div>
                <div className={s.body}>
                  <p className={s.meta}>{p === featured && <b>Featured</b>}<time>{fmt(p)}</time></p>
                  <h3><Link href={href(p)}>{p.title}</Link></h3>
                  {p.excerpt && <p className={s.excerpt}>{p.excerpt}</p>}
                  <Tags post={p} className={s.tags} />
                  <span className={s.more}>Read More <i aria-hidden="true">→</i></span>
                </div>
              </article>
            ))}
          </div>
        </div>
      ))}
      <Topics className={s.topics} />
    </section>
  );
}
