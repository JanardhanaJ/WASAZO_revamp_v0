import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { StickyMobileCTA } from '@/components/layout/StickyMobileCTA';
import { InquiryFormProvider } from '@/components/inquiry/InquiryFormProvider';
import { GoogleAnalytics } from '@/components/analytics/GoogleAnalytics';
import { LocalBusinessJsonLd } from '@/components/seo/LocalBusinessJsonLd';
import { SITE_URL } from '@/lib/constants';
import './globals.css';

const defaultDescription =
  'Professional Septic, Sewage & Infrastructure Cleaning Services in Bengaluru. Septic tanks, water sumps, sewage & drainage, STP, and swimming pools — 24/7 emergency service.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'WASAZO Cleaning Services LLP',
    template: '%s | WASAZO Cleaning Services LLP',
  },
  description: defaultDescription,
  openGraph: {
    title: 'WASAZO Cleaning Services LLP',
    description: defaultDescription,
    url: SITE_URL,
    siteName: 'WASAZO Cleaning Services LLP',
    images: [{ url: '/images/logo/wasazologoc.png' }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WASAZO Cleaning Services LLP',
    description: defaultDescription,
    images: ['/images/logo/wasazologoc.png'],
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col pb-16 sm:pb-0">
        <LocalBusinessJsonLd />
        <GoogleAnalytics />
        <InquiryFormProvider>
          <Header />
          <div className="flex-1">{children}</div>
          <Footer />
          <StickyMobileCTA />
        </InquiryFormProvider>
      </body>
    </html>
  );
}
