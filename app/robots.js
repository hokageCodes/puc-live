export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/hub', '/leave', '/diary', '/login', '/api/'],
    },
    sitemap: 'https://paulusoro.com/sitemap.xml',
  };
}
