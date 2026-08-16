import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Icon } from '@/components/ui/Icon';
import { ProcessSteps } from '@/components/home/ProcessSteps';
import { company } from '@/content/company';
import { buildMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = buildMetadata({
  title: 'About Us',
  description:
    'WASAZO Cleaning Services LLP is a Bengaluru-based septic, sewage, and infrastructure cleaning company, founded in 2025.',
  path: '/about/',
});

export default function AboutPage() {
  return (
    <main className="py-16">
      <Container className="max-w-3xl">
        <SectionHeading
          eyebrow="About Us"
          title="Who We Are"
          align="left"
        />
        <div className="mt-6 space-y-4 text-navy-700">
          <p>
            {company.legalName} is a registered professional cleaning and waste-management services
            provider headquartered in Bengaluru. Founded in {company.founded}, we specialize in
            septic tank, water sump, sewage &amp; drainage, STP, and swimming pool cleaning for
            residential, apartment, hospitality, institutional, and industrial clients across the city.
          </p>
          <p>
            Our team combines trained technicians, modern equipment, and a documented process to
            deliver hygienic, reliable service — with a {company.hours.toLowerCase()} line for
            emergency situations.
          </p>
        </div>
      </Container>

      <Container className="mt-16 max-w-3xl">
        <h2 className="text-2xl font-bold text-navy-900">Company Information</h2>
        <dl className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <dt className="text-sm font-semibold text-navy-500">Legal Name</dt>
            <dd className="mt-1 text-navy-900">{company.legalName}</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-navy-500">LLPIN</dt>
            <dd className="mt-1 text-navy-900">{company.llpin}</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-navy-500">PAN</dt>
            <dd className="mt-1 text-navy-900">{company.pan}</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-navy-500">Founded</dt>
            <dd className="mt-1 text-navy-900">{company.founded}</dd>
          </div>
          {company.addresses.map((address) => (
            <div key={address.label}>
              <dt className="text-sm font-semibold text-navy-500">{address.label}</dt>
              <dd className="mt-1 text-navy-900">
                {address.lines.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Container>

      <Container className="mt-16 max-w-3xl">
        <h2 className="text-2xl font-bold text-navy-900">Why Clients Choose Us</h2>
        <div className="mt-6 space-y-6">
          {company.differentiators.map((item) => (
            <div key={item.title} className="flex gap-4">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-navy-900 text-white">
                <Icon name={item.icon} className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-navy-900">{item.title}</h3>
                <p className="mt-1 text-sm text-navy-600">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>

      <div className="mt-16">
        <ProcessSteps />
      </div>
    </main>
  );
}
