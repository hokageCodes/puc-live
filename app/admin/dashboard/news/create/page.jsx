'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAdminAuth } from '../../../../../components/admin/AdminAuthContext';
import PostFormView from '../../../../../components/admin/news/PostFormView';
import { toast } from 'react-toastify';

const defaultForm = {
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
};

// FIXED: Corrected regex pattern - was [^  -] which matches nothing, should be [^\w\s-]
const generateSlug = (text) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '') // Remove special characters, keep alphanumeric, whitespace, and hyphens
    .replace(/[\s_]+/g, '-')   // Replace spaces and underscores with hyphens
    .replace(/-+/g, '-')        // Replace multiple hyphens with single hyphen
    .replace(/^-|-$/g, '');     // Remove leading/trailing hyphens

export default function CreateBlogPage() {
  const router = useRouter();
  const { getAuthHeaders, basePath } = useAdminAuth();
  const newsBase = basePath || '/admin/dashboard/news';
  const [formData, setFormData] = useState(defaultForm);
  const [coverFile, setCoverFile] = useState(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const tagList = useMemo(
    () =>
      formData.tags
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean),
    [formData.tags]
  );

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files && e.target.files[0];
    setCoverFile(file || null);
    if (file) {
      const url = URL.createObjectURL(file);
      setFormData((prev) => ({ ...prev, coverImage: url }));
    }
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
    const rawValue = e.target.value;
    setFormData((prev) => ({
      ...prev,
      slug: generateSlug(rawValue),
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
    setLoading(true);
    setError('');

    try {
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'https://puc-backend.vercel.app';
      const authHeaders = getAuthHeaders();

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 90000);

      let res;
      try {
        if (coverFile) {
          const data = new FormData();
          data.append('title', formData.title);
          data.append('slug', formData.slug);
          data.append('excerpt', formData.excerpt || '');
          data.append('author', formData.author || '');
          data.append('content', formData.content);
          data.append('status', formData.status);
          data.append('featured', formData.featured.toString());
          if (formData.scheduledAt) data.append('scheduledAt', formData.scheduledAt);
          data.append('tags', JSON.stringify(tagList));
          data.append('coverImage', coverFile);

          res = await fetch(`${backendUrl}/api/blogs`, {
            method: 'POST',
            cache: 'no-store',
            credentials: 'include',
            headers: authHeaders,
            body: data,
            signal: controller.signal,
          });
        } else {
          res = await fetch(`${backendUrl}/api/blogs`, {
            method: 'POST',
            cache: 'no-store',
            credentials: 'include',
            headers: { 'Content-Type': 'application/json', ...authHeaders },
            body: JSON.stringify({ ...formData, tags: tagList }),
            signal: controller.signal,
          });
        }
      } finally {
        clearTimeout(timeoutId);
      }

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || 'Failed to create news post');
      }

      toast.success('News post created successfully.');
      router.push(newsBase);
    } catch (err) {
      console.error('Error creating blog:', err);
      let message = 'Failed to create news post';
      
      if (err.name === 'AbortError') {
        message = 'Request timed out. The image might be too large. Try compressing it or using a smaller file.';
      } else if (err.message) {
        message = err.message;
      }
      
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <PostFormView
      title="Create new news post"
      intro="Craft a polished article for the public site. Provide a strong cover image, a descriptive slug, and rich content to boost engagement."
      backLabel="Back to news list"
      headerAction={{ label: 'Clear form', onClick: () => setFormData(defaultForm) }}
      badge="Draft mode"
      error={error}
      busy={loading}
      submitLabel="Create post"
      busyLabel="Creating…"
      tip={{ feature: 'Pinned to the top of the public news.', footer: 'Tip: publish immediately or keep as a draft while you gather approvals.' }}
      bodyHint="Use headings, quotes, and links to keep the story engaging."
      formData={formData}
      tagList={tagList}
      coverFile={coverFile}
      onFile={handleFileChange}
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
