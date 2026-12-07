'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import ArticleActions from './ArticleActions';
import { sized, srcSet } from '../../../lib/cloudinary';
import ArticleBody from './ArticleBody';
import ArticleTags from './ArticleTags';
import { readingTime } from './useArticle';
import s from './ArticleBrief.module.css';

const dateOf = (b) =>
  new Date(b.publishedAt || b.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

// The article as a printed legal brief: a raised paper sheet, ruled title page, drop cap, justified text.
export default function ArticleBrief({ article }) {
  const { blog } = article;
  const body = useRef(null);

  // A drop cap only suits an article that opens with a real paragraph, not a short label or an image.
  useEffect(() => {
    const first = body.current?.firstElementChild;
    const long = first?.tagName === 'P' && first.textContent.trim().length >= 120;
    if (body.current) body.current.toggleAttribute('data-dropcap', Boolean(long));
  }, [blog.content]);

  return (
    <article className={s.page}>
      <Link href="/news" className={s.back}>← Back to News</Link>
      <div className={s.sheet}>
        <header className={s.head}>
          <p className={s.meta}>
            {blog.featured && <b>Featured</b>}
            <time>{dateOf(blog)}</time><i>·</i><span>{blog.views || 0} views</span><i>·</i><span>{readingTime(blog.content)} min read</span>
          </p>
          <i className={s.rule} aria-hidden="true" />
          <h1>{blog.title}</h1>
          <i className={s.rule} aria-hidden="true" />
          {blog.excerpt && <p className={s.excerpt}>{blog.excerpt}</p>}
          {blog.author && (
            <p className={s.by}>By <Link href={`/news?author=${encodeURIComponent(blog.author)}`}>{blog.author}</Link></p>
          )}
          <ArticleActions article={article} className={s.actions} />
        </header>
        {blog.coverImage && <figure className={s.cover}><img src={sized(blog.coverImage, 1200)} srcSet={srcSet(blog.coverImage, [600, 900, 1200, 1800])} sizes="(min-width: 940px) 800px, 94vw" alt="" fetchPriority="high" /></figure>}
        <ArticleBody ref={body} html={blog.content} className={s.doc} />
        <ArticleTags tags={blog.tags} className={s.tags} />
        <footer className={s.foot}><Link href="/news">← Back to All Posts</Link></footer>
      </div>
    </article>
  );
}
