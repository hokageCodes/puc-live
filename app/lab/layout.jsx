import { notFound } from 'next/navigation';

export const metadata = {
  title: 'Design lab',
  robots: { index: false, follow: false },
};

// Visible locally and on preview deployments, never on the production site.
export default function LabLayout({ children }) {
  if (process.env.VERCEL_ENV === 'production') notFound();
  return children;
}
