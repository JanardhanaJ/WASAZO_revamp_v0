import type { Metadata } from 'next';
import { BookOpen } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { buildMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = buildMetadata({
  title: 'Blog',
  description: 'Educational articles on septic, sewage, and water-tank maintenance from WASAZO — coming soon.',
  path: '/blog/',
});

export default function BlogPage() {
  return (
    <main className="py-24">
      <Container className="max-w-xl text-center">
        <BookOpen className="mx-auto h-10 w-10 text-aqua-500" aria-hidden="true" />
        <h1 className="mt-4 text-3xl font-bold text-navy-900">Blog &amp; Resources</h1>
        <p className="mt-4 text-navy-600">
          We&apos;re working on practical guides covering septic maintenance intervals, sewage vs.
          septic systems, and more. Check back soon — or contact us directly with any question.
        </p>
      </Container>
    </main>
  );
}
