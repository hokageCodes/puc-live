import Link from 'next/link';
import { Tags, Topics, featured, fmt, href, rest } from './shared';
import s from './index.module.css';

// The featured story in full, then every other story as one ruled line of type with a small picture.
export default function Index() {
  return (
    <section className={s.section}>
      <article className={s.feature}>
        <div className={s.photo}><img src={featured.coverImage} alt="" /></div>
        <div className={s.info}>
          <p className={s.meta}><b>Featured</b><time>{fmt(featured)}</time></p>
          <h2><Link href={href(featured)}>{featured.title}</Link></h2>
          {featured.excerpt && <p className={s.excerpt}>{featured.excerpt}</p>}
          <Tags post={featured} className={s.tags} />
          <span className={s.more}>Read More <i aria-hidden="true">→</i></span>
        </div>
      </article>

      <ul className={s.list}>
        {rest.map((p) => (
          <li key={p._id}>
            <article>
              <time>{fmt(p, false)}</time>
              <div className={s.text}>
                <h2><Link href={href(p)}>{p.title}</Link></h2>
                {p.excerpt && <p>{p.excerpt}</p>}
                <Tags post={p} className={s.tags} />
              </div>
              <div className={s.thumb}><img src={p.coverImage} alt="" loading="lazy" /></div>
            </article>
          </li>
        ))}
      </ul>
      <Topics className={s.topics} />
    </section>
  );
}
