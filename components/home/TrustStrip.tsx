import { Container } from '@/components/ui/Container';
import { company } from '@/content/company';

const items = [
  { label: 'Registered LLP', value: `LLPIN: ${company.llpin}` },
  { label: 'Founded', value: company.founded },
  { label: 'Service Area', value: 'Bengaluru & surrounding localities' },
  { label: 'Availability', value: company.hours },
];

export function TrustStrip() {
  return (
    <section className="border-y border-navy-100 bg-navy-50/60 py-6">
      <Container>
        <dl className="grid grid-cols-2 gap-6 text-center sm:grid-cols-4">
          {items.map((item) => (
            <div key={item.label}>
              <dt className="text-xs font-semibold uppercase tracking-wide text-navy-500">
                {item.label}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-navy-900">{item.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
