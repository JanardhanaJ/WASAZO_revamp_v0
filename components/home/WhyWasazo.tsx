import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Icon } from '@/components/ui/Icon';
import { company } from '@/content/company';

export function WhyWasazo() {
  return (
    <section className="bg-navy-50/60 py-20">
      <Container>
        <SectionHeading
          eyebrow="Why WASAZO"
          title="A structured, accountable way to keep your infrastructure clean"
        />
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {company.differentiators.map((item) => (
            <div key={item.title} className="flex gap-4">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-navy-900 text-white">
                <Icon name={item.icon} className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-navy-900">{item.title}</h3>
                <p className="mt-1 text-sm text-navy-600">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
