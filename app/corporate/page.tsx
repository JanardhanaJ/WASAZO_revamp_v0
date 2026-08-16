import type { Metadata } from 'next';
import { Briefcase, ClipboardCheck, FileCheck2, FileText, Handshake, Headset, Receipt, Users } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { InquiryTriggerButton } from '@/components/inquiry/InquiryTriggerButton';
import { Button } from '@/components/ui/Button';
import { CALL_HREF } from '@/lib/constants';
import { buildMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = buildMetadata({
  title: 'Corporate Services',
  description:
    'WASAZO partners with apartment complexes, hotels, hospitals, schools, and corporate facilities for scheduled septic, sewage, and sump maintenance, AMC programs, and documented service.',
  path: '/corporate/',
});

const offerings = [
  { title: 'Vendor Onboarding', description: 'Structured onboarding for facility and procurement teams.', icon: Handshake },
  { title: 'Quotation & Work-Order Workflow', description: 'Clear quotes and work orders for every job, tracked from request to completion.', icon: FileText },
  { title: 'Scheduled Services / AMC Programs', description: 'Annual Maintenance Contracts covering septic, sump, sewage, and pool systems.', icon: ClipboardCheck },
  { title: 'Emergency Response Commitments', description: 'Priority dispatch for AMC and corporate clients during urgent situations.', icon: Headset },
  { title: 'Service Reports', description: 'Documented reports after every visit for your facility records.', icon: FileCheck2 },
  { title: 'Invoice Support', description: 'Clear, itemized invoicing suited to procurement and accounts workflows.', icon: Receipt },
  { title: 'Waste-Handling Documentation', description: 'Documentation of waste collection and handling for your records.', icon: FileText },
  { title: 'Facility / Account Management', description: 'A single point of contact for ongoing service across your properties.', icon: Users },
];

export default function CorporatePage() {
  return (
    <main>
      <section className="bg-navy-900 py-16">
        <Container>
          <Briefcase className="h-8 w-8 text-aqua-300" aria-hidden="true" />
          <h1 className="mt-4 max-w-2xl text-3xl font-bold text-white sm:text-4xl">
            Corporate &amp; Institutional Services
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-navy-100">
            We support apartment complexes, hotels, hospitals, schools, factories, and corporate
            campuses with scheduled maintenance, documented reporting, and account-level service —
            built around how facility and procurement teams actually work.
          </p>
          <div className="mt-8">
            <InquiryTriggerButton variant="cta">Request Corporate Partnership</InquiryTriggerButton>
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <SectionHeading eyebrow="What We Offer" title="Built for Facility & Procurement Teams" align="left" />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {offerings.map((item) => (
              <div key={item.title} className="rounded-2xl border border-navy-100 bg-white p-6">
                <item.icon className="h-6 w-6 text-aqua-600" aria-hidden="true" />
                <h3 className="mt-4 font-semibold text-navy-900">{item.title}</h3>
                <p className="mt-2 text-sm text-navy-600">{item.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="flex flex-col items-center justify-between gap-6 rounded-2xl bg-navy-900 p-8 text-center sm:flex-row sm:text-left">
            <div>
              <h3 className="text-xl font-bold text-white">Looking for an ongoing service partner?</h3>
              <p className="mt-1 text-navy-200">Tell us about your facility and we&apos;ll put together a corporate proposal.</p>
            </div>
            <div className="flex flex-shrink-0 gap-3">
              <InquiryTriggerButton variant="cta">Request Corporate Partnership</InquiryTriggerButton>
              <Button variant="outline" href={CALL_HREF} className="border-white text-white hover:bg-white hover:text-navy-900">
                Call Now
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
