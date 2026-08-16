import Image from 'next/image';
import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { company } from '@/content/company';
import { services } from '@/content/services';

const primaryAddress =
  company.addresses.find((address) => address.isPrimary) ?? company.addresses[0]!;

const footerServiceLinks = [
  'septic-tank-cleaning-bangalore',
  'sewage-cleaning-bangalore',
  'water-sump-cleaning-bangalore',
  'swimming-pool-cleaning-bangalore',
] as const;

export function Footer() {
  return (
    <footer className="bg-navy-950 text-navy-200">
      <Container className="grid grid-cols-1 gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <Image src="/images/logo/wasazologoc.png" alt="WASAZO" width={36} height={36} />
            <span className="text-lg font-bold text-white">WASAZO</span>
          </div>
          <p className="mt-4 text-sm">{company.legalName}</p>
          <p className="mt-1 text-xs text-navy-400">LLPIN: {company.llpin}</p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">Services</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {footerServiceLinks.map((slug) => (
              <li key={slug}>
                <Link href={`/services/${slug}/`} className="hover:text-white">
                  {services[slug].name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">Company</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href="/about/" className="hover:text-white">About Us</Link>
            </li>
            <li>
              <Link href="/projects/" className="hover:text-white">Real Projects</Link>
            </li>
            <li>
              <Link href="/corporate/" className="hover:text-white">Corporate Services</Link>
            </li>
            <li>
              <Link href="/faq/" className="hover:text-white">FAQ</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 h-4 w-4 flex-shrink-0" aria-hidden="true" />
              <span>{company.phones.join(' / ')}</span>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 h-4 w-4 flex-shrink-0" aria-hidden="true" />
              <span>{company.email}</span>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0" aria-hidden="true" />
              <span>{primaryAddress.lines.join(', ')}</span>
            </li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-navy-800 py-6 text-center text-xs text-navy-500">
        © {new Date().getFullYear()} {company.legalName}. All rights reserved.
      </div>
    </footer>
  );
}
