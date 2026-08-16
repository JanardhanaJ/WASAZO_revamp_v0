import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { ProcessSteps } from '@/components/home/ProcessSteps';
import { services } from '@/content/services';
import { Service } from '@/content/types';
import { ServiceHero } from './ServiceHero';
import { ServiceIncludes } from './ServiceIncludes';
import { ServiceEquipment } from './ServiceEquipment';
import { ServiceIndustries } from './ServiceIndustries';
import { ServiceFaq } from './ServiceFaq';
import { ServiceInlineCTA } from './ServiceInlineCTA';

export function ServicePageTemplate({ service }: { service: Service }) {
  const relatedServices = (service.relatedServices ?? [])
    .map((slug) => services[slug])
    .filter((related): related is Service => Boolean(related));

  return (
    <main>
      <ServiceHero service={service} />

      <section className="py-16">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            <div className="space-y-16 lg:col-span-2">
              <ServiceIncludes service={service} />
              <ServiceIndustries service={service} />
              <ServiceFaq service={service} />
            </div>
            <div className="space-y-6">
              <ServiceEquipment service={service} />
              {relatedServices.length > 0 && (
                <div className="rounded-2xl border border-navy-100 p-6">
                  <h3 className="text-lg font-semibold text-navy-900">Related Services</h3>
                  <ul className="mt-4 space-y-2">
                    {relatedServices.map((related) => (
                      <li key={related.slug}>
                        <Link
                          href={`/services/${related.slug}/`}
                          className="text-sm font-medium text-aqua-600 hover:text-aqua-700"
                        >
                          {related.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      <ProcessSteps />

      <section className="py-16">
        <Container>
          <ServiceInlineCTA service={service} />
        </Container>
      </section>
    </main>
  );
}
