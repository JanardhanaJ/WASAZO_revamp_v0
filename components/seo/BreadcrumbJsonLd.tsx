import { buildBreadcrumbJsonLd } from '@/lib/seo/jsonld';
import { JsonLd } from './JsonLd';

export function BreadcrumbJsonLd({ items }: { items: { name: string; path: string }[] }) {
  return <JsonLd data={buildBreadcrumbJsonLd(items)} />;
}
