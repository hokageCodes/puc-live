import { forwardRef } from 'react';
import s from './article.module.css';

// The article's own HTML, set in proper reading type.
const ArticleBody = forwardRef(function ArticleBody({ html, className = '' }, ref) {
  return <div ref={ref} className={`${s.body} ${className}`} dangerouslySetInnerHTML={{ __html: html || '' }} />;
});

export default ArticleBody;
