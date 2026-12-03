import Link from 'next/link';
import { POSTS } from './data';

export const fmt = (p, long = true) =>
  new Date(p.publishedAt || p.createdAt).toLocaleDateString('en-US', long ? { year: 'numeric', month: 'long', day: 'numeric' } : { year: 'numeric', month: 'short', day: 'numeric' });

export const sorted = [...POSTS].sort((a, b) => new Date(b.publishedAt || b.createdAt) - new Date(a.publishedAt || a.createdAt));
export const featured = sorted.find((p) => p.featured) || sorted[0];
export const rest = sorted.filter((p) => p !== featured);
export const allTags = Array.from(new Set(POSTS.flatMap((p) => p.tags || []))).sort();

export const href = (p) => `/news/${p.slug}`;

// Tag links, as on the live page: first few only.
export function Tags({ post, max = 3, className }) {
  const tags = (post.tags || []).slice(0, max);
  if (!tags.length) return null;
  return (
    <span className={className}>
      {tags.map((t) => <Link key={t} href={`/news/tag/${encodeURIComponent(t)}`}>{t}</Link>)}
    </span>
  );
}

export function Topics({ className }) {
  return (
    <aside className={className}>
      <h2>Browse by Topic</h2>
      <div>
        {allTags.map((t) => <Link key={t} href={`/news/tag/${encodeURIComponent(t)}`}>{t}</Link>)}
      </div>
    </aside>
  );
}
