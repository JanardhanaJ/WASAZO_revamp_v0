import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { services } from '@/content/services';
import { ServiceSlug } from '@/content/types';
import { ServicePageTemplate } from '@/components/services/ServicePageTemplate';

export function generateStaticParams() {
  return Object.keys(services).map((slug) => ({ slug }));
}

function getService(slug: string) {
  return services[slug as ServiceSlug];
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const service = getService(params.slug);
  if (!service) return {};

  return {
    title: service.seo.title,
    description: service.seo.description,
    alternates: { canonical: `/services/${service.slug}/` },
  };
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = getService(params.slug);
  if (!service) notFound();

  return <ServicePageTemplate service={service} />;
}
