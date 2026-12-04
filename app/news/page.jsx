'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import NewsHero from '../../components/news/NewsHero';
import NewsIndex from '../../components/news/NewsIndex';

function BlogPageContent() {
  const searchParams = useSearchParams();
  const authorFilter = searchParams?.get('author');
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    setFailed(false);
    setLoading(true);
    try {
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "https://puc-backend.vercel.app";
      const res = await fetch(`${backendUrl}/api/blogs/public`);

      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      const data = await res.json();
      const list = Array.isArray(data) ? data : (data?.data ?? data?.blogs ?? []);
      setBlogs(list);
    } catch (err) {
      console.error('Failed to fetch blogs:', err);
      setFailed(true);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white overflow-x-hidden">
        <NewsHero author={authorFilter} />
        <div className="py-16 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading news posts...</p>
        </div>
      </div>
    );
  }

  if (failed) {
    return (
      <div className="min-h-screen bg-white overflow-x-hidden">
        <NewsHero author={authorFilter} />
        <div className="py-16 text-center">
          <p className="text-xl text-slate-600 mb-6">We could not load the news right now.</p>
          <button
            type="button"
            onClick={fetchBlogs}
            className="inline-block px-8 py-3 rounded-full text-white bg-[#01553d] hover:bg-[#013d2d] transition duration-300"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  let filteredBlogs = blogs;
  if (authorFilter) {
    filteredBlogs = blogs.filter(blog =>
      blog.author && blog.author.toLowerCase().includes(authorFilter.toLowerCase())
    );
  }

  const featuredPost = filteredBlogs.find(blog => blog.featured);
  const regularPosts = filteredBlogs.filter(blog => !blog.featured);

  const allTags = Array.from(
    new Set(blogs.flatMap(blog => blog.tags || []))
  ).sort();

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <NewsHero author={authorFilter} count={filteredBlogs.length} />

      {filteredBlogs.length > 0 && (
        <NewsIndex featured={featuredPost} posts={regularPosts} tags={allTags} />
      )}

      {filteredBlogs.length === 0 && !loading && (
        <div className="max-w-7xl mx-auto px-4 py-20 text-center overflow-hidden">
          <p className="text-xl md:text-2xl text-slate-500 mb-4">
            {authorFilter
              ? `No articles found by ${authorFilter}.`
              : 'No news posts yet. Check back soon!'}
          </p>
          {authorFilter && (
            <Link
              href="/news"
              className="inline-block mt-4 px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
            >
              View all news
            </Link>
          )}
          <div className="mt-8 text-6xl">📝</div>
        </div>
      )}
    </div>
  );
}

export default function BlogPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center pt-32">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    }>
      <BlogPageContent />
    </Suspense>
  );
}
