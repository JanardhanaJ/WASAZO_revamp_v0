import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { industries } from '@/content/industries';
import { IndustryCard } from './IndustryCard';

export function IndustriesGrid() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeading eyebrow="Who We Serve" title="Industries We Serve" />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((industry) => (
            <IndustryCard key={industry.slug} industry={industry} />
          ))}
        </div>
      </Container>
    </section>
  );
}
