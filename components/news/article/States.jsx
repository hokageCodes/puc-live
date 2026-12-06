import Link from 'next/link';
import s from './states.module.css';

export function ArticleLoading() {
  return (
    <div className={s.state}>
      <div className={s.spin} aria-hidden="true" />
      <p>Loading blog post...</p>
    </div>
  );
}

export function ArticleError({ message, onRetry }) {
  return (
    <div className={s.state}>
      <h1>Post Not Found</h1>
      <p>{message || 'The blog post you are looking for does not exist.'}</p>
      <div className={s.row}>
        <Link href="/news" className={s.btn}>Back to News</Link>
        {onRetry && <button type="button" className={s.btn} onClick={onRetry}>Try again</button>}
      </div>
    </div>
  );
}
