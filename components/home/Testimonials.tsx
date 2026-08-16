import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { testimonials } from '@/content/testimonials';
import { clientNames } from '@/content/clients';
import { TestimonialCard } from './TestimonialCard';

export function Testimonials() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeading eyebrow="Reviews" title="What Clients Say" />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-navy-500">
            Organizations We&apos;ve Worked With
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            {clientNames.map((name) => (
              <span key={name} className="text-lg font-semibold text-navy-400">
                {name}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
