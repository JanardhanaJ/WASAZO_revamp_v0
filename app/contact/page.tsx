import { Suspense } from 'react';
import type { Metadata } from 'next';
import { Mail, MapPin, Phone } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { company } from '@/content/company';
import { buildMetadata } from '@/lib/seo/metadata';
import { ContactForm } from './ContactForm';

export const metadata: Metadata = buildMetadata({
  title: 'Contact Us / Get a Quote',
  description:
    'Get a free site assessment and transparent quote for septic, sewage, sump, or pool cleaning in Bengaluru. Call, WhatsApp, or request a quote online.',
  path: '/contact/',
});

export default function ContactPage() {
  return (
    <main className="py-16">
      <Container>
        <SectionHeading eyebrow="Get In Touch" title="Contact Us / Get a Quote" align="left" />
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-2xl border border-navy-100 bg-white p-8 shadow-sm">
            <Suspense fallback={null}>
              <ContactForm />
            </Suspense>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="flex items-center gap-2 font-semibold text-navy-900">
                <Phone className="h-5 w-5 text-aqua-600" aria-hidden="true" /> Phone
              </h3>
              <p className="mt-1 text-sm text-navy-600">{company.phones.join(' / ')}</p>
            </div>
            <div>
              <h3 className="flex items-center gap-2 font-semibold text-navy-900">
                <Mail className="h-5 w-5 text-aqua-600" aria-hidden="true" /> Email
              </h3>
              <p className="mt-1 text-sm text-navy-600">{company.email}</p>
            </div>
            {company.addresses.map((address) => (
              <div key={address.label}>
                <h3 className="flex items-center gap-2 font-semibold text-navy-900">
                  <MapPin className="h-5 w-5 text-aqua-600" aria-hidden="true" /> {address.label}
                </h3>
                <p className="mt-1 text-sm text-navy-600">{address.lines.join(', ')}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </main>
  );
}
