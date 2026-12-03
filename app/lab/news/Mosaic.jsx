import Link from 'next/link';
import { Tags, Topics, featured, fmt, href, rest } from './shared';
import s from './mosaic.module.css';

// An asymmetric magazine grid of raised cards: the featured story is the big one.
export default function Mosaic() {
  return (
    <section className={s.section}>
      <div className={s.grid}>
        <article className={`${s.card} ${s.big}`}>
          <img src={featured.coverImage} alt="" />
          <div className={s.overlay}>
            <p className={s.meta}><b>Featured</b><time>{fmt(featured)}</time></p>
            <h2><Link href={href(featured)}>{featured.title}</Link></h2>
            {featured.excerpt && <p className={s.excerpt}>{featured.excerpt}</p>}
            <span className={s.more}>Read More <i aria-hidden="true">→</i></span>
          </div>
        </article>
        {rest.map((p) => (
          <article key={p._id} className={s.card}>
            <div className={s.photo}><img src={p.coverImage} alt="" loading="lazy" /></div>
            <div className={s.body}>
              <time>{fmt(p)}</time>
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
