import { permanentRedirect } from 'next/navigation';

// Topic pages now live on /news itself, filtered in place: /news/tag/Energy%20Law -> /news?topic=Energy%20Law
export default async function TagPage({ params }) {
  const { tag } = await params;
  let topic = tag || '';
  try { topic = decodeURIComponent(topic); } catch { /* keep as is */ }
  permanentRedirect(topic ? `/news?topic=${encodeURIComponent(topic)}` : '/news');
}
