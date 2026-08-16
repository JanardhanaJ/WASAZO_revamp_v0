import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { locationClusterList } from '@/content/locationClusters';

export function ServiceAreasSection() {
  return (
    <section className="bg-navy-50/60 py-20">
      <Container>
        <SectionHeading eyebrow="Where We Work" title="Service Areas Across Bengaluru" />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {locationClusterList.map((cluster) => (
            <Link
              key={cluster.slug}
              href={`/service-areas/${cluster.slug}/`}
              className="group rounded-2xl border border-navy-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-lg"
            >
              <MapPin className="h-6 w-6 text-aqua-600" aria-hidden="true" />
              <h3 className="mt-3 font-semibold text-navy-900">{cluster.name}</h3>
              <p className="mt-2 text-sm text-navy-600">{cluster.localities.slice(0, 3).join(', ')} &amp; more</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-aqua-600 group-hover:text-aqua-700">
                View coverage <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
