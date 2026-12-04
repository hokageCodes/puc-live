import Link from 'next/link';
import s from './NewsHero.module.css';

// The sentence is the headline; the title is the small label above it.
// On an author's page the label names the author and the headline gives the count.
export default function NewsHero({ author, count }) {
  return (
    <section className={s.section}>
      <h1>{author ? `Articles by ${author}` : 'Our News'}</h1>
      {author ? (
        <>
          {typeof count === 'number' && (
            <p className={s.big}>{count} {count === 1 ? 'article' : 'articles'} found</p>
          )}
          <Link href="/news" className={s.back}>← View all news</Link>
        </>
      ) : (
        <p className={s.big}>Insights, updates, and thought leadership from our team</p>
      )}
    </section>
  );
}
