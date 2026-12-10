// Server component — Terms of Service page with SEO metadata.
import LegalDocumentView from '@/components/LegalDocumentView';

export const metadata = {
  title: 'Terms of Service | Taruna Technology — IT Company in Vadodara, Gujarat',
  description:
    'Read the Terms of Service of Taruna Technology, an IT company based in Vadodara, Gujarat, India. Learn about our service agreements, intellectual property, payment terms, and user responsibilities.',
  keywords: [
    'Taruna Technology terms of service',
    'IT company terms and conditions Vadodara',
    'software development service terms Gujarat',
    'Taruna Technology legal terms',
  ],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://tarunatech.com/terms-of-service',
  },
  openGraph: {
    title: 'Terms of Service | Taruna Technology — IT Company in Vadodara, Gujarat',
    description:
      'Terms of Service of Taruna Technology, an IT company based in Vadodara, Gujarat, India, serving businesses across Ahmedabad, Surat & Gujarat.',
    url: 'https://tarunatech.com/terms-of-service',
    images: [
      {
        url: '/logo.png',
        width: 512,
        height: 512,
        alt: 'Taruna Technology — Terms of Service',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'Terms of Service | Taruna Technology — Vadodara, Gujarat',
    description: 'Terms of Service of Taruna Technology, IT company in Vadodara, Gujarat, India.',
    images: ['/logo.png'],
  },
};

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://tarunatech.com' },
    { '@type': 'ListItem', position: 2, name: 'Terms of Service', item: 'https://tarunatech.com/terms-of-service' },
  ],
};

export default function TermsOfServicePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <LegalDocumentView type="terms" />
    </>
  );
}
