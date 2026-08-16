import { buildFaqJsonLd } from '@/lib/seo/jsonld';
import { FAQItem } from '@/content/types';
import { JsonLd } from './JsonLd';

export function FaqJsonLd({ items }: { items: FAQItem[] }) {
  if (items.length === 0) return null;
  return <JsonLd data={buildFaqJsonLd(items)} />;
}
