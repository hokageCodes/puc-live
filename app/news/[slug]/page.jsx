'use client';

import { useParams } from 'next/navigation';
import ArticleBrief from '../../../components/news/article/ArticleBrief';
import { ArticleError, ArticleLoading } from '../../../components/news/article/States';
import { useArticle } from '../../../components/news/article/useArticle';

export default function SingleBlogPage() {
  const params = useParams();
  const article = useArticle(params?.slug);

  if (article.loading) return <ArticleLoading />;
  if (article.error || !article.blog) return <ArticleError message={article.error} onRetry={article.reload} />;
  return <ArticleBrief article={article} />;
}
