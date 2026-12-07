'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import { useAdminAuth } from '../../../../components/admin/AdminAuthContext';
import { useRefetchOnVisible } from '../../../../hooks/useRefetchOnVisible';
import u from '../../../../components/admin/ui.module.css';
import n from '../../../../components/admin/news.module.css';
import {
  Plus,
  RefreshCw,
  Search,
  Filter,
  FileText,
  CheckCircle2,
  Clock,
  Star,
  Eye,
  Edit,
  Trash2,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

const statusMeta = {
  draft: { label: 'Draft', tone: undefined, icon: Clock },
  published: { label: 'Published', tone: 'good', icon: CheckCircle2 },
  scheduled: { label: 'Scheduled', tone: 'info', icon: Clock },
};

const PAGE_SIZE = 10;

const formatDate = (dateString) => {
  if (!dateString) return '—';
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export default function BlogManagementPage() {
  const router = useRouter();
  const { getAuthHeaders, basePath } = useAdminAuth();
  const newsBase = basePath || '/admin/dashboard/news';
  const [blogs, setBlogs] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [page, setPage] = useState(1);

  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'https://puc-backend.vercel.app';

  const fetchBlogs = useCallback(
    async (arg) => {
      const showToast = arg === true || (typeof arg === 'object' && arg?.showToast);
      const soft = typeof arg === 'object' && arg?.soft === true;
      try {
        if (!soft) setLoading(true);

        const res = await fetch(`${backendUrl}/api/blogs/admin/all`, {
          cache: 'no-store',
          credentials: 'include',
          headers: getAuthHeaders(),
        });

        if (!res.ok) {
          const errorData = await res.json().catch(() => ({}));
          throw new Error(errorData.message || 'Unable to load news posts.');
        }

        const data = await res.json();
        const list = Array.isArray(data) ? data : (data?.data ?? data?.blogs ?? []);
        setBlogs(list);
        if (showToast) {
          toast.success('News posts refreshed.');
        }
      } catch (err) {
        console.error('Failed to fetch blogs:', err);
        toast.error(err.message || 'Failed to fetch news posts.');
      } finally {
        if (!soft) setLoading(false);
      }
    },
    [backendUrl, getAuthHeaders]
  );

  useEffect(() => {
    fetchBlogs();
  }, [fetchBlogs]);

  useRefetchOnVisible(() => fetchBlogs({ soft: true }));

  useEffect(() => {
    let data = [...blogs];

    if (statusFilter !== 'all') {
      data = data.filter((blog) => (blog.status || 'draft') === statusFilter);
    }

    if (featuredOnly) {
      data = data.filter((blog) => blog.featured);
    }

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      data = data.filter((blog) => {
        const haystack = [
          blog.title,
          blog.excerpt,
          blog.author,
          ...(blog.tags || []),
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        return haystack.includes(term);
      });
    }

    setFiltered(data);
    setPage(1);
  }, [blogs, statusFilter, featuredOnly, searchTerm]);

  // Keep the arrows rolling for at least a moment, so a fast reload still shows that it worked.
  const handleRefresh = async () => {
    if (isRefreshing) return;
    setIsRefreshing(true);
    await Promise.all([fetchBlogs(true), new Promise((r) => setTimeout(r, 900))]);
    setIsRefreshing(false);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm('Delete this post? This action cannot be undone.');
    if (!confirmDelete) return;

    try {
      const res = await fetch(`${backendUrl}/api/blogs/${id}`, {
        method: 'DELETE',
        cache: 'no-store',
        credentials: 'include',
        headers: getAuthHeaders(),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to delete news post.');
      }

      toast.success('News post deleted.');
      setBlogs((prev) => prev.filter((blog) => blog._id !== id));
    } catch (err) {
      console.error('Failed to delete blog:', err);
      toast.error(err.message || 'Failed to delete news post.');
    }
  };

  const stats = useMemo(() => {
    const total = blogs.length;
    const published = blogs.filter((b) => b.status === 'published').length;
    const drafts = blogs.filter((b) => (b.status || 'draft') === 'draft').length;
    const featured = blogs.filter((b) => b.featured).length;

    return {
      total,
      published,
      drafts,
      featured,
    };
  }, [blogs]);

  if (loading && !isRefreshing) {
    return (
      <div className={`${u.root} ${u.page}`}>
        <div className={`${u.card} ${n.loading} ${u.muted}`} role="status">
          <span className={n.spin} aria-hidden="true" />
          <p>Loading news posts...</p>
        </div>
      </div>
    );
  }

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(Math.max(page, 1), totalPages);
  const visiblePosts = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || Math.abs(i - safePage) <= 1) pageNumbers.push(i);
  }
  const goTo = (next) => {
    setPage(next);
    document.querySelector('main')?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const tiles = [
    { label: 'Total Posts', value: stats.total, icon: FileText, sub: 'Everything in the content library.' },
    { label: 'Published', value: stats.published, icon: CheckCircle2, sub: 'Live on the public blog.' },
    { label: 'Drafts', value: stats.drafts, icon: Clock, sub: 'Still in review or awaiting revisions.' },
    { label: 'Featured', value: stats.featured, icon: Star, sub: 'Spotlight stories promoted to the top of the public page.' },
  ];

  return (
    <div className={`${u.root} ${u.page}`}>
      <header className={n.head}>
        <div className={n.headText}>
          <button type="button" onClick={() => router.back()} className={`${u.ghost} ${n.back}`}>
            <ArrowLeft aria-hidden="true" />
            Back to news list
          </button>
          <h1 className={u.title}>News Management</h1>
          <p className={u.sub}>
            Publish insight pieces, highlight firm achievements, and keep the public news fresh.
            Drafts stay private until you publish.
          </p>
        </div>
        <div className={n.actions}>
          <button type="button" onClick={handleRefresh} className={u.ghost} aria-busy={isRefreshing}>
            <RefreshCw className={isRefreshing ? u.roll : undefined} aria-hidden="true" />
            Refresh
          </button>
          <button type="button" onClick={() => router.push(`${newsBase}/create`)} className={u.btn}>
            <Plus aria-hidden="true" />
            New Post
          </button>
        </div>
      </header>

      <section className={n.stats} aria-label="Totals">
        {tiles.map(({ label, value, icon: Icon, sub }) => (
          <div key={label} className={`${u.card} ${u.pad} ${n.stat}`}>
            <div className={n.statTop}>
              <p className={`${n.statLabel} ${u.muted}`}>{label}</p>
              <span className={u.badge}><Icon aria-hidden="true" /></span>
            </div>
            <p className={n.statValue}>{value}</p>
            <p className={`${n.statSub} ${u.muted}`}>{sub}</p>
          </div>
        ))}
      </section>

      <section className={n.toolbar}>
        <div className={n.search}>
          <Search aria-hidden="true" />
          <input
            type="search"
            aria-label="Search posts"
            placeholder="Search titles, excerpts, authors or tags..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={n.input}
          />
        </div>
        <label className={n.field}>
          <span><Filter size={14} aria-hidden="true" style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }} />Status</span>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className={n.select}>
            <option value="all">All</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
            <option value="scheduled">Scheduled</option>
          </select>
        </label>
        <button type="button" onClick={() => setFeaturedOnly((prev) => !prev)} aria-pressed={featuredOnly} className={n.toggle}>
          <Star aria-hidden="true" />
          Featured {featuredOnly ? 'Only' : 'Filter'}
        </button>
        <span className={`${n.count} ${u.muted}`} role="status">
          {filtered.length} result{filtered.length === 1 ? '' : 's'}
        </span>
      </section>

      {filtered.length === 0 ? (
        <section className={`${u.card} ${n.empty}`}>
          <span className={u.badge}><FileText aria-hidden="true" /></span>
          <div>
            <h2 className={u.h2}>Nothing matches yet</h2>
            <p className={u.sub}>Refine your filters or create something new to fill this space.</p>
          </div>
          <div className={n.actions} style={{ justifyContent: 'center' }}>
            <button
              type="button"
              onClick={() => { setSearchTerm(''); setStatusFilter('all'); setFeaturedOnly(false); }}
              className={u.ghost}
            >
              Reset Filters
            </button>
            <button type="button" onClick={() => router.push(`${newsBase}/create`)} className={u.btn}>
              <Plus aria-hidden="true" />
              Create Post
            </button>
          </div>
        </section>
      ) : (
        <ul className={n.list}>
          {visiblePosts.map((blog) => {
            const statusKey = (blog.status || 'draft').toLowerCase();
            const status = statusMeta[statusKey] || statusMeta['draft'];
            const StatusIcon = status.icon;
            const hasCover = Boolean(blog.coverImage);

            return (
              <li key={blog._id}>
                <article className={`${u.card} ${n.post}`}>
                  <div className={n.cover}>
                    {hasCover ? (
                      <img src={blog.coverImage} alt={blog.title} loading="lazy" />
                    ) : (
                      <div className={n.noCover}>No cover image</div>
                    )}
                    {blog.featured && (
                      <span className={n.star}><Star aria-hidden="true" />Featured</span>
                    )}
                  </div>

                  <div className={n.body}>
                    <div className={n.meta}>
                      <div className={n.tags}>
                        <span className={u.pill} data-tone={status.tone}>
                          <StatusIcon size={13} aria-hidden="true" style={{ marginRight: 6 }} />
                          {status.label}
                        </span>
                        {blog.category && <span className={n.cat}>{blog.category}</span>}
                      </div>
                      <span className={n.views}>
                        <Eye aria-hidden="true" />
                        {blog.views || 0} views
                      </span>
                    </div>

                    <div>
                      <h2 className={n.title}>{blog.title}</h2>
                      {blog.excerpt && <p className={n.excerpt}>{blog.excerpt}</p>}
                    </div>

                    {blog.tags && blog.tags.length > 0 && (
                      <p className={n.hash}>
                        {blog.tags.slice(0, 5).map((tag, index) => (
                          <span key={`${blog._id}-tag-${index}`}>#{tag}</span>
                        ))}
                        {blog.tags.length > 5 && <span className={n.more}>+{blog.tags.length - 5} more</span>}
                      </p>
                    )}

                    <div className={n.foot}>
                      <p className={n.by}>
                        <b>{blog.author || 'Editorial Team'}</b>
                        <span aria-hidden="true">•</span>
                        <span>{formatDate(blog.publishedAt || blog.createdAt)}</span>
                      </p>
                      <div className={n.row}>
                        <button type="button" onClick={() => router.push(`${newsBase}/edit/${blog._id}`)} className={`${u.btn} ${n.small}`}>
                          <Edit aria-hidden="true" />
                          Edit
                        </button>
                        <button type="button" onClick={() => router.push(`/news/${blog.slug}`)} className={`${u.ghost} ${n.small}`}>
                          <Eye aria-hidden="true" />
                          View Live
                        </button>
                        <button type="button" onClick={() => handleDelete(blog._id)} className={`${u.ghost} ${n.small} ${n.del}`}>
                          <Trash2 aria-hidden="true" />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      )}

      {totalPages > 1 && (
        <nav className={n.pager} aria-label="Pages">
          <p className={`${n.count} ${u.muted}`}>
            {(safePage - 1) * PAGE_SIZE + 1}–{Math.min(safePage * PAGE_SIZE, filtered.length)} of {filtered.length}
          </p>
          <div className={n.pages}>
            <button type="button" className={n.pg} onClick={() => goTo(Math.max(safePage - 1, 1))} disabled={safePage === 1} aria-label="Previous page">
              <ChevronLeft aria-hidden="true" />
            </button>
            {pageNumbers.map((num, i) => (
              <span key={num} style={{ display: 'contents' }}>
                {i > 0 && num - pageNumbers[i - 1] > 1 && <span className={n.gap}>…</span>}
                <button type="button" className={n.pg} onClick={() => goTo(num)} aria-current={num === safePage ? 'page' : undefined} aria-label={`Page ${num}`}>{num}</button>
              </span>
            ))}
            <button type="button" className={n.pg} onClick={() => goTo(Math.min(safePage + 1, totalPages))} disabled={safePage === totalPages} aria-label="Next page">
              <ChevronRight aria-hidden="true" />
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}
