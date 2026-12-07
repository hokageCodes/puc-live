'use client';

import { useEffect, useMemo, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAdminAuth } from '../../../../../../components/admin/AdminAuthContext';
import PostFormView, { PostLoading } from '../../../../../../components/admin/news/PostFormView';
import { toast } from 'react-toastify';

const generateSlug = (text) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^ -\u007F]+/g, '')
    .replace(/[\W_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');

export default function EditBlogPage() {
  const router = useRouter();
  const params = useParams();
  const { getAuthHeaders, basePath } = useAdminAuth();
  const newsBase = basePath || '/admin/dashboard/news';
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    excerpt: '',
    author: '',
    coverImage: '',
    tags: '',
    content: '',
    status: 'draft',
    scheduledAt: '',
    featured: false,
  });
  const [slugTouched, setSlugTouched] = useState(true);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const tagList = useMemo(
    () =>
      formData.tags
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean),
    [formData.tags]
  );

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'https://puc-backend.vercel.app';

        const res = await fetch(`${backendUrl}/api/blogs/id/${params.id}`, {
          cache: 'no-store',
          credentials: 'include',
          headers: getAuthHeaders(),
        });

        if (!res.ok) {
          throw new Error('Failed to load news post');
        }

        const blog = await res.json();
        setFormData({
          title: blog.title || '',
          slug: blog.slug || '',
          excerpt: blog.excerpt || '',
          author: blog.author || '',
          coverImage: blog.coverImage || '',
          tags: Array.isArray(blog.tags) ? blog.tags.join(', ') : '',
          content: blog.content || '',
          status: blog.status || 'draft',
          scheduledAt: blog.scheduledAt ? new Date(blog.scheduledAt).toISOString().slice(0, 16) : '',
          featured: Boolean(blog.featured),
        });
        setSlugTouched(true);
      } catch (err) {
        console.error('Failed to fetch blog:', err);
        const message = err.message || 'Failed to load news post';
        setError(message);
        toast.error(message);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [params.id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleTitleChange = (e) => {
    const title = e.target.value;
    setFormData((prev) => ({
      ...prev,
      title,
      slug: slugTouched ? prev.slug : generateSlug(title),
    }));
  };

  const handleSlugChange = (e) => {
    setSlugTouched(true);
    setFormData((prev) => ({
      ...prev,
      slug: generateSlug(e.target.value),
    }));
  };

  const resetSlug = () => {
    setSlugTouched(false);
    setFormData((prev) => ({
      ...prev,
      slug: generateSlug(prev.title || ''),
    }));
  };

  const handleContentChange = (content) => {
    setFormData((prev) => ({ ...prev, content }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    try {
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'https://puc-backend.vercel.app';

      // Create abort controller for timeout - increased to 90 seconds
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 90000); // 90 second timeout

      let res;
      try {
        res = await fetch(`${backendUrl}/api/blogs/${params.id}`, {
          method: 'PUT',
          cache: 'no-store',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
          body: JSON.stringify({ ...formData, tags: tagList }),
          signal: controller.signal,
        });
      } finally {
        clearTimeout(timeoutId);
      }

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || 'Failed to update news post');
      }

      toast.success('News post updated successfully.');
      router.push(newsBase);
    } catch (err) {
      console.error('Error updating blog:', err);
      let message = 'Failed to update news post';
      
      if (err.name === 'AbortError') {
        message = 'Request timed out. Please try again.';
      } else if (err.message) {
        message = err.message;
      }
      
      setError(message);
      toast.error(message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <PostLoading text="Loading news post…" />;

  return (
    <PostFormView
      title="Edit news post"
      intro="Update the content, imagery, and publishing status for this article. Saved changes go live immediately when published."
      backLabel="Back to blog list"
      headerAction={{ label: 'Reset slug', onClick: resetSlug }}
      badge={formData.status === 'published' ? 'Live' : 'Draft'}
      error={error}
      busy={saving}
      submitLabel="Save changes"
      busyLabel="Saving…"
      tip={{ feature: 'Pinned to the top of the public blog.', footer: 'All updates are recorded. Published posts refresh instantly once saved.' }}
      bodyHint="Update the content and formatting. Saved changes are immediate when published."
      formData={formData}
      tagList={tagList}
      requireCover
      onChange={handleChange}
      onTitle={handleTitleChange}
      onSlug={handleSlugChange}
      onResetSlug={resetSlug}
      onContent={handleContentChange}
      onToggleFeatured={() => setFormData((prev) => ({ ...prev, featured: !prev.featured }))}
      onSubmit={handleSubmit}
      onCancel={() => router.back()}
    />
  );
}
