import './globals.css';
import Footer from '../components/footer/Footer';
import { Analytics } from '@vercel/analytics/next';
import expertise from '../data/expertise';
import { practiceId } from '../data/practiceId';
import AdminWrapper from '../components/AdminWrapper';
import ToastProvider from '../components/ToastProvider';
import ScrollLock from '../components/ScrollLock';

export const metadata = {
  title: 'Paul Usoro & Co | Top Commercial Law Firm in Nigeria',
  description:
    'Paul Usoro & Co is Nigeria’s premier law firm known for excellence in the legal space.',
  authors: [{ name: 'Hokage Creative Labs' }],
  keywords: [
    'Paul Usoro & Co',
    'PUC Law Firm',
    'Commercial Law Nigeria',
    'Litigation Experts Lagos',
    'Legal Advisory Nigeria',
    'Top Law Firms in Nigeria',
    'Dispute Resolution Nigeria',
    'Regulatory Compliance Legal Services',
    'Intellectual Property Law Nigeria',
    'Corporate Law Advisory',
    'Arbitration Services Nigeria',
    'Banking Law Nigeria',
    'Oil and Gas Legal Services',
    'Telecom Legal Experts Nigeria',
    'Election Petition Lawyers',
    'Tech Legal Services',
    'Real Estate Law Nigeria',
    'Legal Consultants Nigeria',
    'Paul Usoro SAN',
    'Professional Legal Services',
    'PUC Legal Team',
    'Law firm with legacy',
    'Business Law Nigeria',
    'Legal representation in Lagos',
    'Nigeria’s foremost litigation firm',
    'Paul Usoro Chambers',
    'PUC Legal Practice',
    'Client-focused legal strategy',
    'PUC dispute resolution specialists',
  ],
  openGraph: {
    title: 'Paul Usoro & Co | Top Commercial Law Firm in Nigeria',
    description:
      'Paul Usoro & Co is Nigeria’s premier law firm offering legal advisory and litigation services to top clients across all sectors.',
    url: './',
    siteName: 'Paul Usoro & Co',
    images: [
      {
        url: 'https://paulusoro.com/assets/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Paul Usoro & Co',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@paulusoroco',
    creator: '@paulusoroco',
    images: ['https://paulusoro.com/assets/og-image.jpg'],
  },
  metadataBase: new URL('https://paulusoro.com'),
  alternates: {
    canonical: './',
  },
  robots: {
    index: true,
    follow: true,
  },
};

// next/head does nothing in the App Router, so structured data is rendered directly.
const organisationSchema = {
  '@context': 'https://schema.org',
  '@type': 'LegalService',
  name: 'Paul Usoro & Co',
  url: 'https://paulusoro.com',
  logo: 'https://paulusoro.com/assets/logo.png',
  image: 'https://paulusoro.com/assets/og-image.jpg',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Lagos',
    addressCountry: 'NG',
  },
  areaServed: { '@type': 'Country', name: 'Nigeria' },
  description:
    "Nigeria's leading litigation and corporate law firm providing top-tier legal services to clients across banking, oil & gas, telecoms, and more.",
};

// Built on the server so the navigation does not ship all of the expertise text to the browser.
const practices = Object.entries(expertise).map(([key, area]) => ({
  id: practiceId(key),
  title: area.title,
}));

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organisationSchema) }}
        />
        <ToastProvider />
        <ScrollLock />
        <AdminWrapper practices={practices}>{children}</AdminWrapper>
        <Analytics />
      </body>
    </html>
  );
}
