// app/admin/dashboard/page.js
'use client';

import { useEffect, useMemo, useState, useCallback } from 'react';
import { useAdminAuth } from '../../../components/admin/AdminAuthContext';
import { useRefetchOnVisible } from '../../../hooks/useRefetchOnVisible';
import Link from 'next/link';
import u from '../../../components/admin/ui.module.css';
import o from '../../../components/admin/overview.module.css';
import {
  Users,
  FileText,
  CheckCircle2,
  Clock,
  RefreshCw,
  ArrowUpRight,
  Eye,
  PenSquare,
  Settings,
} from 'lucide-react';


export default function AdminDashboard() {
  const { getAuthHeaders } = useAdminAuth();
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [stats, setStats] = useState({
    totalStaff: 0,
    totalBlogs: 0,
    publishedBlogs: 0,
    draftBlogs: 0,
    recentBlogs: [],
    featuredBlogs: [],
    newestStaff: [],
  });
  const [error, setError] = useState('');

  const adminName = useMemo(() => {
    if (typeof window === 'undefined') return 'Admin';
    try {
      const stored = JSON.parse(window.localStorage.getItem('adminData'));
      if (stored?.email) {
        return stored.email.split('@')[0];
      }
    } catch (err) {
      console.warn('Failed to parse stored admin info:', err);
    }
    return 'Admin';
  }, []);

  const loadStats = useCallback(async (showToast = false) => {
    try {
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'https://puc-backend.vercel.app';

      const authHeaders = getAuthHeaders();
      const [staffRes, blogsRes] = await Promise.all([
        fetch(`${backendUrl}/api/staff`, {
          cache: 'no-store',
          credentials: 'include',
          headers: authHeaders,
        }),
        fetch(`${backendUrl}/api/blogs/admin/all`, {
          cache: 'no-store',
          credentials: 'include',
          headers: authHeaders,
        }),
      ]);

      if (!staffRes.ok && !blogsRes.ok) {
        throw new Error('Unable to load dashboard data.');
      }

      const [staffRaw, blogRaw] = await Promise.all([
        staffRes.ok ? staffRes.json() : Promise.resolve([]),
        blogsRes.ok ? blogsRes.json() : Promise.resolve([]),
      ]);

      const staffData = Array.isArray(staffRaw) ? staffRaw : (staffRaw?.data ?? staffRaw?.staff ?? []);
      const blogData = Array.isArray(blogRaw) ? blogRaw : (blogRaw?.data ?? blogRaw?.blogs ?? []);

      const sortedBlogs = [...blogData].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      const recentBlogs = sortedBlogs.slice(0, 4);
      const featuredBlogs = sortedBlogs.filter((blog) => blog.featured).slice(0, 3);

      const newestStaff = [...staffData]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 4);

      setStats({
        totalStaff: staffData.length,
        totalBlogs: blogData.length,
        publishedBlogs: blogData.filter((blog) => blog.status === 'published').length,
        draftBlogs: blogData.filter((blog) => blog.status === 'draft').length,
        recentBlogs,
        featuredBlogs,
        newestStaff,
      });
      setError('');
    } catch (err) {
      console.error('Dashboard load failed:', err);
      setError(err.message || 'Failed to load dashboard data.');
    } finally {
      setLoading(false);
    }
  }, [getAuthHeaders]);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  // Keep the arrows rolling for at least a moment, so a fast reload still shows that it worked.
  const refresh = async () => {
    if (isRefreshing) return;
    setIsRefreshing(true);
    await Promise.all([loadStats(true), new Promise((r) => setTimeout(r, 900))]);
    setIsRefreshing(false);
  };

  useRefetchOnVisible(() => loadStats(false));

  const metrics = [
    { label: 'Team members', value: stats.totalStaff, icon: Users, description: 'Profiles live in the directory', href: '/admin/dashboard/staff' },
    { label: 'News posts', value: stats.totalBlogs, icon: FileText, description: 'Published + drafts', href: '/admin/dashboard/news' },
    { label: 'Published', value: stats.publishedBlogs, icon: CheckCircle2, description: 'Live on the website', href: '/admin/dashboard/news' },
    { label: 'Drafts', value: stats.draftBlogs, icon: Clock, description: 'Waiting for review', href: '/admin/dashboard/news' },
  ];

  const quick = [
    { href: '/admin/dashboard/news/create', title: 'Draft a new news post', text: 'Jump straight into the editor', icon: PenSquare },
    { href: '/admin/dashboard/staff', title: 'Manage staff visibility', text: 'Update bios and order', icon: Users },
    { href: '/admin/dashboard/settings', title: 'Review admin settings', text: 'Password & theme', icon: Settings },
  ];

  const tone = (status) => (status === 'published' ? 'good' : status === 'scheduled' ? 'info' : undefined);

  return (
    <div className={`${u.root} ${u.page}`}>
      <section className={`${u.card} ${u.pad} ${o.hero}`}>
        <div className={o.heroText}>
          <p className={u.eyebrow}>Overview</p>
          <h1 className={u.title}>Welcome back, {adminName}.</h1>
          <p className={u.sub}>
            Monitor content momentum, keep an eye on staff visibility, and jump into the tasks that matter most. Everything updates in real time as submissions go live.
          </p>
        </div>
        <div className={o.actions}>
          <button type="button" onClick={refresh} className={u.ghost} aria-busy={isRefreshing}>
            <RefreshCw className={isRefreshing ? u.roll : undefined} aria-hidden="true" />
            Refresh data
          </button>
          <Link href="/admin/dashboard/news/create" className={u.btn}>
            <PenSquare aria-hidden="true" />
            New post
          </Link>
        </div>
      </section>

      {error && <div className={u.notice} role="alert">{error}</div>}

      {loading ? (
        <div className={`${u.card} ${o.loading} ${u.muted}`} role="status">
          <span className={o.spin} aria-hidden="true" />
          Loading dashboard…
        </div>
      ) : (
        <>
          <section className={o.metrics} aria-label="Totals">
            {metrics.map(({ label, value, icon: Icon, description, href }) => (
              <Link key={label} href={href} className={`${u.card} ${u.pad} ${o.tile} ${u.tile}`}>
                <div className={o.tileTop}>
                  <p className={`${o.label} ${u.muted}`}>{label}</p>
                  <span className={u.badge}><Icon aria-hidden="true" /></span>
                </div>
                <p className={o.value}>{value}</p>
                <p className={`${o.meta} ${u.muted}`}>{description}</p>
              </Link>
            ))}
          </section>

          <section className={o.grid}>
            <article className={`${u.card} ${u.pad}`}>
              <div className={o.head}>
                <div>
                  <h2 className={u.h2}>Recent news activity</h2>
                  <p className={`${o.meta} ${u.muted}`}>Latest posts and their performance at a glance.</p>
                </div>
                <Link href="/admin/dashboard/news" className={u.link}>
                  Manage posts <ArrowUpRight aria-hidden="true" />
                </Link>
              </div>

              {stats.recentBlogs.length === 0 ? (
                <div className={`${u.empty} ${o.stack}`} style={{ marginTop: 18, alignItems: 'center' }}>
                  <p className={u.muted}>No news posts yet. Publish your first story to populate this feed.</p>
                  <Link href="/admin/dashboard/news/create" className={u.btn}>
                    <PenSquare aria-hidden="true" />
                    Write a post
                  </Link>
                </div>
              ) : (
                <ul className={o.list}>
                  {stats.recentBlogs.map((blog) => (
                    <li key={blog._id}>
                      <Link href={`/admin/dashboard/news/edit/${blog._id}`} className={u.row}>
                        <div className={o.main}>
                          <div className={o.tags}>
                            <span className={u.pill} data-tone={tone(blog.status)}>{blog.status}</span>
                            {blog.featured && <span className={u.pill} data-tone="warn">Featured</span>}
                          </div>
                          <h3 className={o.name}>{blog.title}</h3>
                          <p className={`${o.meta} ${u.muted}`}>
                            {new Date(blog.createdAt).toLocaleDateString()} • {(blog.tags || []).slice(0, 2).join(', ') || 'No tags'}
                          </p>
                        </div>
                        <span className={`${o.views} ${u.muted}`}>
                          <Eye aria-hidden="true" />
                          {blog.views || 0}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </article>

            <aside className={o.stack}>
              <article className={`${u.card} ${u.pad}`}>
                <div className={o.head}>
                  <h2 className={u.h2}>Newest team members</h2>
                  <Link href="/admin/dashboard/staff" className={u.link}>View all</Link>
                </div>

                {stats.newestStaff.length === 0 ? (
                  <p className={`${u.muted} ${o.meta}`} style={{ marginTop: 16 }}>No staff profiles yet. Add a team member to populate this list.</p>
                ) : (
                  <ul className={o.list}>
                    {stats.newestStaff.map((member) => (
                      <li key={member._id} className={u.row}>
                        <div className={o.main}>
                          <p className={o.person}>{member.firstName} {member.lastName}</p>
                          <p className={`${o.meta} ${u.muted}`}>
                            {member.position || 'Role pending'} • {new Date(member.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <span className={u.pill} data-tone={member.isVisible === false ? undefined : 'good'}>
                          {member.isVisible === false ? 'Hidden' : 'Live'}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>

              <article className={`${u.card} ${u.pad}`}>
                <h2 className={u.h2}>Quick actions</h2>
                <ul className={o.list}>
                  {quick.map(({ href, title, text, icon: Icon }) => (
                    <li key={href}>
                      <Link href={href} className={u.row}>
                        <span className={o.quick}>
                          <span className={u.badge}><Icon aria-hidden="true" /></span>
                          <span className={o.main}>
                            <span className={o.person}>{title}</span>
                            <span className={`${o.meta} ${u.muted}`}>{text}</span>
                          </span>
                        </span>
                        <ArrowUpRight className={u.muted} width="18" height="18" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            </aside>
          </section>
        </>
      )}
    </div>
  );
}
