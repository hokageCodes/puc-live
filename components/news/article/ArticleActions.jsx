'use client';

import { Check, Copy, Heart, Share2 } from 'lucide-react';
import s from './actions.module.css';

// Like, share and copy link. "rail" shows icons only (the like count stays visible).
export default function ArticleActions({ article, variant = 'row', className = '' }) {
  const { likesCount, isLiked, likeLoading, copied, toggleLike, share, copyLink } = article;
  const likeLabel = likeLoading ? 'Saving...' : `${likesCount} like${likesCount === 1 ? '' : 's'}`;
  return (
    <div className={`${s.actions} ${s[variant]} ${className}`}>
      <button type="button" onClick={toggleLike} disabled={likeLoading} aria-pressed={isLiked} aria-label={likeLabel} className={`${s.btn} ${isLiked ? s.liked : ''}`}>
        <Heart aria-hidden="true" className={isLiked ? s.fill : ''} />
        <span>{variant === 'rail' ? likesCount : likeLabel}</span>
      </button>
      <button type="button" onClick={share} aria-label="Share" className={s.btn}>
        <Share2 aria-hidden="true" />
        <span>Share</span>
      </button>
      <button type="button" onClick={copyLink} aria-label={copied ? 'Copied' : 'Copy link'} className={s.btn}>
        {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
        <span>{copied ? 'Copied' : 'Copy link'}</span>
      </button>
    </div>
  );
}
