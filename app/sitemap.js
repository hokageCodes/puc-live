const SITE = 'https://paulusoro.com';
const API = (process.env.NEXT_PUBLIC_BACKEND_URL || 'https://puc-backend.vercel.app').replace(/\/$/, '');

// Rebuild hourly so newly published staff and articles appear.
export const revalidate = 3600;

// A backend outage must not break the build or the static entries.
async function fetchList(path) {
  try {
    const res = await fetch(`${API}${path}`, {
      next: { revalidate },
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : (data?.data ?? data?.blogs ?? []);
  } catch {
    return [];
  }
}

export default async function sitemap() {
  const [staff, posts] = await Promise.all([
    fetchList('/api/public/staff'),
    fetchList('/api/blogs/public'),
  ]);

  const pages = ['', '/firm', '/expertise', '/people', '/news', '/careers', '/job-openings', '/contact'];

  return [
    ...pages.map((path) => ({ url: `${SITE}${path}` })),
    ...staff.filter((m) => m._id).map((m) => ({ url: `${SITE}/people/${m._id}` })),
    ...posts
      .filter((p) => p.slug)
      .map((p) => ({ url: `${SITE}/news/${p.slug}`, lastModified: p.updatedAt || p.publishedAt })),
  ];
}
