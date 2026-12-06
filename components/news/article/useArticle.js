'use client';

import { useCallback, useEffect, useState } from 'react';
import { toast } from 'react-toastify';

const getVisitorId = () => {
  if (typeof window === 'undefined') return '';
  let saved = localStorage.getItem('puc_blog_visitor_id');
  if (!saved) {
    saved = typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID()
      : `visitor-${Math.random().toString(36).slice(2)}-${Date.now()}`;
    localStorage.setItem('puc_blog_visitor_id', saved);
  }
  return saved;
};

export const readingTime = (html = '') => {
  const words = html.replace(/<[^>]*>/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
};

// Everything the article page does: load the post, like it, share it, copy its link.
export function useArticle(slug) {
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [likesCount, setLikesCount] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [likeLoading, setLikeLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'https://puc-backend.vercel.app';

  const load = useCallback(async () => {
    if (!slug) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${backendUrl}/api/blogs/${slug}?visitorId=${getVisitorId()}`);
      if (!res.ok) {
        setError(res.status === 404 ? 'Blog post not found' : 'Failed to load blog post');
        setBlog(null);
        return;
      }
      const data = await res.json();
      const { isLiked: liked = false, likesCount: likes = 0, ...rest } = data;
      setBlog(rest);
      setIsLiked(Boolean(liked));
      setLikesCount(typeof likes === 'number' ? likes : 0);
    } catch (err) {
      console.error('Failed to fetch blog:', err);
      setError('Failed to load blog post');
      setBlog(null);
    } finally {
      setLoading(false);
    }
  }, [backendUrl, slug]);

  useEffect(() => { load(); }, [load]);

  const toggleLike = async () => {
    if (!blog || likeLoading) return;
    setLikeLoading(true);
    try {
      const res = await fetch(`${backendUrl}/api/blogs/${slug}/like`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ visitorId: getVisitorId() }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || 'Unable to update like');
      }
      const data = await res.json();
      setLikesCount(typeof data.likesCount === 'number' ? data.likesCount : likesCount);
      setIsLiked(Boolean(data.isLiked));
    } catch (err) {
      console.error('Toggle like failed:', err);
      toast.error(err.message || 'Could not update like. Please try again.');
    } finally {
      setLikeLoading(false);
    }
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      toast.success('Link copied to clipboard');
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error('Copy link failed:', err);
      toast.error('Unable to copy link');
    }
  };

  const share = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: blog?.title || 'Paulusoro & Co.', text: blog?.excerpt || '', url: window.location.href });
      } else {
        await copyLink();
      }
    } catch (err) {
      if (err?.name !== 'AbortError') {
        console.error('Share failed:', err);
        toast.error('Unable to share link');
      }
    }
  };

  return { blog, loading, error, likesCount, isLiked, likeLoading, copied, toggleLike, share, copyLink, reload: load };
}
