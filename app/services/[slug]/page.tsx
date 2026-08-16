import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { services } from '@/content/services';
import { ServiceSlug } from '@/content/types';
import { ServicePageTemplate } from '@/components/services/ServicePageTemplate';
import { ServiceJsonLd } from '@/components/seo/ServiceJsonLd';
import { FaqJsonLd } from '@/components/seo/FaqJsonLd';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { buildMetadata } from '@/lib/seo/metadata';

export function generateStaticParams() {
  return Object.keys(services).map((slug) => ({ slug }));
}

function getService(slug: string) {
  return services[slug as ServiceSlug];
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const service = getService(params.slug);
  if (!service) return {};

  return buildMetadata({
    title: service.seo.title,
    description: service.seo.description,
    path: `/services/${service.slug}/`,
    ogImage: service.heroImage,
  });
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = getService(params.slug);
  if (!service) notFound();

  return (
    <>
      <ServiceJsonLd service={service} />
      <FaqJsonLd items={service.faq} />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: service.name, path: `/services/${service.slug}/` },
        ]}
      />
      <ServicePageTemplate service={service} />
    </>
  );
}
