// Server component — Privacy Policy page with SEO metadata.
import LegalDocumentView from '@/components/LegalDocumentView';

export const metadata = {
  title: 'Privacy Policy | Taruna Technology — IT Company in Vadodara, Gujarat',
  description:
    'Read the Privacy Policy of Taruna Technology, an IT company based in Vadodara, Gujarat, India. We serve businesses across Vadodara, Ahmedabad, Surat & Gujarat. Learn how we collect, use and protect your personal information.',
  keywords: [
    'Taruna Technology privacy policy',
    'IT company privacy policy Vadodara',
    'data privacy Gujarat',
    'software company privacy India',
  ],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://tarunatech.com/privacy-policy',
  },
  openGraph: {
    title: 'Privacy Policy | Taruna Technology — IT Company in Vadodara, Gujarat',
    description:
      'Privacy Policy of Taruna Technology, an IT company based in Vadodara, Gujarat, India, serving businesses across Ahmedabad, Surat & Gujarat.',
    url: 'https://tarunatech.com/privacy-policy',
    images: [
      {
        url: '/logo.png',
        width: 512,
        height: 512,
        alt: 'Taruna Technology — Privacy Policy',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'Privacy Policy | Taruna Technology — Vadodara, Gujarat',
    description: 'Privacy Policy of Taruna Technology, IT company in Vadodara, Gujarat, India.',
    images: ['/logo.png'],
  },
};

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://tarunatech.com' },
    { '@type': 'ListItem', position: 2, name: 'Privacy Policy', item: 'https://tarunatech.com/privacy-policy' },
  ],
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <LegalDocumentView type="privacy" />
    </>
  );
}
