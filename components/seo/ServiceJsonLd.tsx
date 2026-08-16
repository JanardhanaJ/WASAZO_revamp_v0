import { buildServiceJsonLd } from '@/lib/seo/jsonld';
import { Service } from '@/content/types';
import { JsonLd } from './JsonLd';

export function ServiceJsonLd({ service }: { service: Service }) {
  return <JsonLd data={buildServiceJsonLd(service)} />;
}
