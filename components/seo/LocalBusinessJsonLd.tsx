import { buildLocalBusinessJsonLd } from '@/lib/seo/jsonld';
import { JsonLd } from './JsonLd';

export function LocalBusinessJsonLd() {
  return <JsonLd data={buildLocalBusinessJsonLd()} />;
}
