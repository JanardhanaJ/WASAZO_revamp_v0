import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { locationClusters } from '@/content/locationClusters';
import { ClusterSlug } from '@/content/types';
import { ServiceAreaTemplate } from '@/components/service-areas/ServiceAreaTemplate';

export function generateStaticParams() {
  return Object.keys(locationClusters).map((cluster) => ({ cluster }));
}

function getCluster(slug: string) {
  return locationClusters[slug as ClusterSlug];
}

export function generateMetadata({ params }: { params: { cluster: string } }): Metadata {
  const cluster = getCluster(params.cluster);
  if (!cluster) return {};

  return {
    title: cluster.seo.title,
    description: cluster.seo.description,
    alternates: { canonical: `/service-areas/${cluster.slug}/` },
  };
}

export default function ServiceAreaPage({ params }: { params: { cluster: string } }) {
  const cluster = getCluster(params.cluster);
  if (!cluster) notFound();

  return <ServiceAreaTemplate cluster={cluster} />;
}
