import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { InquiryTriggerButton } from '@/components/inquiry/InquiryTriggerButton';
import { Button } from '@/components/ui/Button';
import { LocationCluster } from '@/content/types';
import { serviceList } from '@/content/services';
import { CALL_HREF } from '@/lib/constants';
import { LocalityList } from './LocalityList';

export function ServiceAreaTemplate({ cluster }: { cluster: LocationCluster }) {
  return (
    <main>
      <section className="bg-navy-900 py-16">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-4 text-sm text-navy-300">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/service-areas/" className="hover:text-white">Service Areas</Link>
            <span className="mx-2">/</span>
            <span className="text-white">{cluster.name}</span>
          </nav>
          <h1 className="max-w-2xl text-3xl font-bold text-white sm:text-4xl">
            Septic, Sewage &amp; Sump Cleaning in {cluster.name}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-navy-100">{cluster.intro}</p>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <h2 className="text-2xl font-bold text-navy-900">Localities We Serve</h2>
          <div className="mt-6">
            <LocalityList localities={cluster.localities} />
          </div>

          <h2 className="mt-16 text-2xl font-bold text-navy-900">Available Services</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {serviceList.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}/`}
                className="rounded-xl border border-navy-100 px-4 py-3 text-sm font-medium text-navy-800 hover:border-aqua-400 hover:text-aqua-600"
              >
                {service.name}
              </Link>
            ))}
          </div>

          <div className="mt-16 flex flex-col items-center justify-between gap-6 rounded-2xl bg-navy-900 p-8 text-center sm:flex-row sm:text-left">
            <div>
              <h3 className="text-xl font-bold text-white">Need service in {cluster.name}?</h3>
              <p className="mt-1 text-navy-200">Get a free site assessment and a transparent quote.</p>
            </div>
            <div className="flex flex-shrink-0 gap-3">
              <InquiryTriggerButton variant="cta">Get a Quote</InquiryTriggerButton>
              <Button variant="outline" href={CALL_HREF} className="border-white text-white hover:bg-white hover:text-navy-900">
                Call Now
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
