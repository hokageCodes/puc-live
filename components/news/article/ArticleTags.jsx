import Link from 'next/link';

export default function ArticleTags({ tags, className = '' }) {
  if (!tags?.length) return null;
  return (
    <div className={className}>
      {tags.map((t) => (
        <Link key={t} href={`/news?topic=${encodeURIComponent(t)}`}>{t}</Link>
      ))}
    </div>
  );
}
