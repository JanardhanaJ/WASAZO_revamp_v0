import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Accordion } from '@/components/ui/Accordion';
import { FaqJsonLd } from '@/components/seo/FaqJsonLd';
import { faqItems } from '@/content/faq';
import { buildMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = buildMetadata({
  title: 'Frequently Asked Questions',
  description: 'Answers to common questions about WASAZO\'s septic, sewage, sump, and pool cleaning services in Bengaluru.',
  path: '/faq/',
});

export default function FAQPage() {
  return (
    <main className="py-16">
      <FaqJsonLd items={faqItems} />
      <Container className="max-w-3xl">
        <SectionHeading eyebrow="Support" title="Frequently Asked Questions" align="left" />
        <div className="mt-12">
          <Accordion items={faqItems} />
        </div>
      </Container>
    </main>
  );
}
