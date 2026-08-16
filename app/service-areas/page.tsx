import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { locationClusterList } from '@/content/locationClusters';
import { buildMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = buildMetadata({
  title: 'Service Areas in Bengaluru',
  description:
    'WASAZO provides septic, sewage, sump, and pool cleaning services across North, East, South, and Central/West Bengaluru.',
  path: '/service-areas/',
});

export default function ServiceAreasPage() {
  return (
    <main className="py-16">
      <Container>
        <SectionHeading
          eyebrow="Coverage"
          title="Service Areas Across Bengaluru"
          description="We group our coverage into four zones. Select a zone to see the specific localities we serve."
          align="left"
        />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {locationClusterList.map((cluster) => (
            <Link
              key={cluster.slug}
              href={`/service-areas/${cluster.slug}/`}
              className="group rounded-2xl border border-navy-100 bg-white p-8 shadow-sm transition-shadow hover:shadow-lg"
            >
              <MapPin className="h-6 w-6 text-aqua-600" aria-hidden="true" />
              <h2 className="mt-3 text-xl font-semibold text-navy-900">{cluster.name}</h2>
              <p className="mt-2 text-sm text-navy-600">{cluster.localities.join(', ')}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-aqua-600 group-hover:text-aqua-700">
                View coverage <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </main>
  );
}
