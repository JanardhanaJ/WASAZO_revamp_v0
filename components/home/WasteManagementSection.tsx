import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';

/**
 * Content here is intentionally conservative: the client has indicated an intent
 * to route collected waste toward a specific disposal/treatment path, but exact
 * claims (site, permits, treatment method) are pending documentation review.
 * Do not add specific compliance/certification language to this section until
 * that documentation is confirmed — see {{PENDING_VERIFICATION}} markers below.
 */
const stages = [
  {
    title: 'Collection',
    description: 'Waste is collected on-site using vacuum pumps and suction tankers by trained technicians.',
  },
  {
    title: 'Secure Transportation',
    description: 'Collected waste is transported off-site in sealed tankers to prevent spillage or contamination.',
  },
  {
    title: 'Designated Disposal / Treatment',
    description: '{{PENDING_VERIFICATION: exact disposal/treatment site and process to be confirmed and published here.}}',
  },
  {
    title: 'Documented Handling',
    description: '{{PENDING_VERIFICATION: service/disposal documentation process to be confirmed.}}',
  },
  {
    title: 'Environmental Safeguards',
    description: '{{PENDING_VERIFICATION: specific environmental safeguards and applicable approvals to be confirmed before publishing.}}',
  },
];

export function WasteManagementSection() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          eyebrow="Responsible Waste Management"
          title="How We Handle What We Collect"
          description="We are finalizing documentation on our disposal and treatment process. The stages below reflect our current approach — exact site and compliance details will be published here once confirmed."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {stages.map((stage, index) => (
            <div key={stage.title} className="rounded-2xl border border-navy-100 p-6">
              <span className="text-xs font-semibold uppercase tracking-wide text-aqua-600">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-2 font-semibold text-navy-900">{stage.title}</h3>
              <p className="mt-2 text-sm text-navy-600">{stage.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
