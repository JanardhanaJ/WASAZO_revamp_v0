'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { InquiryTriggerButton } from '@/components/inquiry/InquiryTriggerButton';
import { CALL_HREF, WHATSAPP_HREF } from '@/lib/constants';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/#services', label: 'Services' },
  { href: '/service-areas/', label: 'Service Areas' },
  { href: '/about/', label: 'About' },
  { href: '/projects/', label: 'Projects' },
  { href: '/corporate/', label: 'Corporate' },
  { href: '/faq/', label: 'FAQ' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-navy-100 bg-white/95 backdrop-blur">
      <Container className="flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/images/logo/wasazologoc.png" alt="WASAZO" width={44} height={44} priority />
          <span className="text-lg font-bold text-navy-900">WASAZO</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-navy-700 transition-colors hover:text-aqua-600"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button variant="ghost" href={CALL_HREF} className="!px-3">
            <Phone className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button variant="ghost" href={WHATSAPP_HREF} className="!px-3">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
          </Button>
          <InquiryTriggerButton variant="cta">Get a Quote</InquiryTriggerButton>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-navy-900 lg:hidden"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </Container>

      {mobileOpen && (
        <div className="border-t border-navy-100 bg-white lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-navy-700 hover:bg-navy-50"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 flex gap-3">
              <Button variant="outline" href={CALL_HREF} className="flex-1">
                <Phone className="h-4 w-4" aria-hidden="true" /> Call
              </Button>
              <InquiryTriggerButton variant="cta" className="flex-1" onClick={() => setMobileOpen(false)}>
                Get a Quote
              </InquiryTriggerButton>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
