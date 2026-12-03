import Link from 'next/link';
import s from './NewsIndex.module.css';

const date = (p) =>
  new Date(p.publishedAt || p.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

function Tags({ post, max = 3 }) {
  const tags = (post.tags || []).slice(0, max);
  if (!tags.length) return null;
  return (
    <span className={s.tags}>
      {tags.map((t) => <Link key={t} href={`/news/tag/${encodeURIComponent(t)}`}>{t}</Link>)}
    </span>
  );
}

// The featured story in full, then every other story as one ruled line of type with a picture.
// Desktop: date | text | small picture. Tablet: picture beside the text. Phone: full-width picture on top.
export default function NewsIndex({ featured, posts, tags }) {
  return (
    <section className={s.section}>
      {featured && (
        <article className={s.feature}>
          <div className={s.photo}><img src={featured.coverImage} alt="" fetchPriority="high" /></div>
          <div className={s.info}>
            <p className={s.meta}><b>Featured</b><time>{date(featured)}</time></p>
            <h2><Link href={`/news/${featured.slug}`}>{featured.title}</Link></h2>
            {featured.excerpt && <p className={s.excerpt}>{featured.excerpt}</p>}
            <Tags post={featured} max={6} />
            <span className={s.more}>Read More <i aria-hidden="true">→</i></span>
          </div>
        </article>
      )}

      {posts.length > 0 ? (
        <ul className={s.list}>
          {posts.map((p) => (
            <li key={p._id}>
              <article>
                <div className={s.thumb}><img src={p.coverImage} alt="" loading="lazy" /></div>
                <time>{date(p)}</time>
                <div className={s.text}>
                  <h2><Link href={`/news/${p.slug}`}>{p.title}</Link></h2>
                  {p.excerpt && <p>{p.excerpt}</p>}
                  <Tags post={p} />
                  <span className={s.more}>Read More <i aria-hidden="true">→</i></span>
                </div>
              </article>
            </li>
          ))}
        </ul>
      ) : (
        <p className={s.none}>No additional articles at the moment.</p>
      )}

      {tags.length > 0 && (
        <aside className={s.topics}>
          <h2>Browse by Topic</h2>
          <div>
            {tags.map((t) => <Link key={t} href={`/news/tag/${encodeURIComponent(t)}`}>{t}</Link>)}
          </div>
        </aside>
      )}
    </section>
  );
}
