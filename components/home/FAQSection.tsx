import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Accordion } from '@/components/ui/Accordion';
import { faqItems } from '@/content/faq';

export function FAQSection() {
  return (
    <section className="py-20">
      <Container className="max-w-3xl">
        <SectionHeading eyebrow="Questions" title="Frequently Asked Questions" />
        <div className="mt-12">
          <Accordion items={faqItems.slice(0, 5)} />
        </div>
        <div className="mt-6 text-center">
          <Link href="/faq/" className="text-sm font-semibold text-aqua-600 hover:text-aqua-700">
            View all FAQs
          </Link>
        </div>
      </Container>
    </section>
  );
}
