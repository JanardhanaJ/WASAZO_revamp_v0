import type { Metadata } from 'next';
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
      <body>{children}</body>
    </html>
  );
}
