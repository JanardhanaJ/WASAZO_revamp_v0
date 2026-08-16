import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { processSteps } from '@/content/process';
import { ProcessStepCard } from './ProcessStepCard';

export function ProcessSteps() {
  return (
    <section className="bg-navy-50/60 py-20">
      <Container>
        <SectionHeading eyebrow="Our Process" title="How We Work" />
        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((step) => (
            <ProcessStepCard key={step.step} step={step} />
          ))}
        </div>
      </Container>
    </section>
  );
}
