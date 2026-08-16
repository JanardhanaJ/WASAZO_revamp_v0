import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { services } from '@/content/services';
import { ServiceCard } from './ServiceCard';

const coreCategories = [
  { slug: 'septic-tank-cleaning-bangalore', label: 'Septic Tank' },
  { slug: 'sewage-cleaning-bangalore', label: 'Sewage & Drainage' },
  { slug: 'water-sump-cleaning-bangalore', label: 'Water Sump / Tank' },
  { slug: 'stp-tank-cleaning-bangalore', label: 'STP Tank' },
  { slug: 'swimming-pool-cleaning-bangalore', label: 'Swimming Pool' },
  { slug: 'amc-maintenance-services-bangalore', label: 'AMC' },
] as const;

export function ServicesGrid() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          eyebrow="What We Do"
          title="Core Services"
          description="Six specialized service lines, each backed by a certified team, modern equipment, and a documented process."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {coreCategories.map((category) => (
            <ServiceCard key={category.slug} service={services[category.slug]} label={category.label} />
          ))}
        </div>
      </Container>
    </section>
  );
}
