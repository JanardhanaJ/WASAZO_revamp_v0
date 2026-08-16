import type { MetadataRoute } from 'next';
import { services } from '@/content/services';
import { locationClusters } from '@/content/locationClusters';
import { SITE_URL } from '@/lib/constants';

const staticRoutes = [
  '/',
  '/about/',
  '/projects/',
  '/corporate/',
  '/blog/',
  '/contact/',
  '/faq/',
  '/service-areas/',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const serviceRoutes = Object.keys(services).map((slug) => `/services/${slug}/`);
  const clusterRoutes = Object.keys(locationClusters).map((slug) => `/service-areas/${slug}/`);

  const allRoutes = [...staticRoutes, ...serviceRoutes, ...clusterRoutes];

  return allRoutes.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: path === '/' ? 'weekly' : 'monthly',
    priority: path === '/' ? 1 : path.startsWith('/services/') ? 0.8 : 0.6,
  }));
}
