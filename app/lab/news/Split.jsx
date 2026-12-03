import Link from 'next/link';
import { Tags, Topics, featured, fmt, href, rest } from './shared';
import s from './split.module.css';

// The featured story stays pinned on the left while the rest of the stories scroll on the right.
export default function Split() {
  return (
    <section className={s.section}>
      <div className={s.wrap}>
        <article className={s.feature}>
          <div className={s.photo}><img src={featured.coverImage} alt="" /></div>
          <div className={s.info}>
            <p className={s.meta}><b>Featured</b><time>{fmt(featured)}</time></p>
            <h2><Link href={href(featured)}>{featured.title}</Link></h2>
            {featured.excerpt && <p className={s.excerpt}>{featured.excerpt}</p>}
            <span className={s.more}>Read More <i aria-hidden="true">→</i></span>
          </div>
        </article>
        <div className={s.stream}>
          {rest.map((p) => (
            <article key={p._id} className={s.row}>
              <div className={s.thumb}><img src={p.coverImage} alt="" loading="lazy" /></div>
              <div className={s.text}>
                <time>{fmt(p)}</time>
                <h3><Link href={href(p)}>{p.title}</Link></h3>
                {p.excerpt && <p className={s.excerpt}>{p.excerpt}</p>}
                <Tags post={p} className={s.tags} />
              </div>
            </article>
          ))}
          <Topics className={s.topics} />
        </div>
      </div>
    </section>
  );
}
