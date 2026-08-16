import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { locationClusters } from '@/content/locationClusters';
import { ClusterSlug } from '@/content/types';
import { ServiceAreaTemplate } from '@/components/service-areas/ServiceAreaTemplate';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { buildMetadata } from '@/lib/seo/metadata';

export function generateStaticParams() {
  return Object.keys(locationClusters).map((cluster) => ({ cluster }));
}

function getCluster(slug: string) {
  return locationClusters[slug as ClusterSlug];
}

export function generateMetadata({ params }: { params: { cluster: string } }): Metadata {
  const cluster = getCluster(params.cluster);
  if (!cluster) return {};

  return buildMetadata({
    title: cluster.seo.title,
    description: cluster.seo.description,
    path: `/service-areas/${cluster.slug}/`,
  });
}

export default function ServiceAreaPage({ params }: { params: { cluster: string } }) {
  const cluster = getCluster(params.cluster);
  if (!cluster) notFound();

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Service Areas', path: '/service-areas/' },
          { name: cluster.name, path: `/service-areas/${cluster.slug}/` },
        ]}
      />
      <ServiceAreaTemplate cluster={cluster} />
    </>
  );
}
