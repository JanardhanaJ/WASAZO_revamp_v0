import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { StickyMobileCTA } from '@/components/layout/StickyMobileCTA';
import { InquiryFormProvider } from '@/components/inquiry/InquiryFormProvider';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'WASAZO Cleaning Services LLP',
    template: '%s | WASAZO Cleaning Services LLP',
  },
  description:
    'Professional Septic, Sewage & Infrastructure Cleaning Services in Bengaluru.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col pb-16 sm:pb-0">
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
