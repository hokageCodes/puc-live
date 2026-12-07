'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import TopicFilter from './TopicFilter';
import { sized, srcSet } from '../../lib/cloudinary';
import s from './NewsIndex.module.css';

const date = (p) =>
  new Date(p.publishedAt || p.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

function Card({ post, lead, onTopic }) {
  const tags = (post.tags || []).slice(0, lead ? 5 : 3);
  return (
    <article className={`${s.card} ${lead ? s.lead : ''}`}>
      <div className={s.photo}>
        <img
          src={sized(post.coverImage, lead ? 1200 : 900)}
          srcSet={srcSet(post.coverImage)}
          sizes={lead ? '(min-width: 900px) 55vw, 100vw' : '(min-width: 900px) 50vw, 100vw'}
          alt=""
          loading={lead ? 'eager' : 'lazy'}
          fetchPriority={lead ? 'high' : undefined}
        />
      </div>
      <div className={s.body}>
        <p className={s.meta}>
          {lead && <b>Featured</b>}
          <time>{date(post)}</time>
        </p>
        <h2><Link href={`/news/${post.slug}`}>{post.title}</Link></h2>
        {post.excerpt && <p className={s.excerpt}>{post.excerpt}</p>}
        {tags.length > 0 && (
          <span className={s.tags}>
            {tags.map((t) => <button key={t} type="button" onClick={() => onTopic(t)}>{t}</button>)}
          </span>
        )}
        <span className={s.more}>Read More <i aria-hidden="true">→</i></span>
      </div>
    </article>
  );
}

// A grid of raised cards (the featured story leads, wide), filtered in place by topic.
export default function NewsIndex({ posts }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const topic = params.get('topic') || '';

  const topics = useMemo(() => {
    const counts = new Map();
    posts.forEach((p) => new Set(p.tags || []).forEach((t) => counts.set(t, (counts.get(t) || 0) + 1)));
    return [...counts].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  }, [posts]);

  const setTopic = (value) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set('topic', value); else next.delete('topic');
    const query = next.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  const list = topic ? posts.filter((p) => (p.tags || []).some((t) => t.toLowerCase() === topic.toLowerCase())) : posts;
  const lead = list.find((p) => p.featured);
  const rest = lead ? list.filter((p) => p !== lead) : list;

  return (
    <section className={s.section}>
      <div className={s.bar}>
        <p className={s.count} aria-live="polite">
          {list.length} {list.length === 1 ? 'article' : 'articles'}{topic ? ` in ${topic}` : ''}
        </p>
        {topics.length > 0 && <TopicFilter topics={topics} total={posts.length} value={topic} onChange={setTopic} />}
      </div>

      {list.length > 0 ? (
        <div className={s.grid}>
          {lead && <Card post={lead} lead onTopic={setTopic} />}
          {rest.map((p) => <Card key={p._id} post={p} onTopic={setTopic} />)}
        </div>
      ) : (
        <div className={s.empty}>
          <p>No articles for this topic.</p>
          <button type="button" onClick={() => setTopic('')}>Show all articles</button>
        </div>
      )}
    </section>
  );
}
