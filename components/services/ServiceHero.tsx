import Image from 'next/image';
import Link from 'next/link';
import { MessageCircle, Phone } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { InquiryTriggerButton } from '@/components/inquiry/InquiryTriggerButton';
import { Service } from '@/content/types';
import { CALL_HREF, WHATSAPP_HREF } from '@/lib/constants';

export function ServiceHero({ service }: { service: Service }) {
  return (
    <section className="relative overflow-hidden bg-navy-900">
      <div className="absolute inset-0">
        <Image src={service.heroImage} alt="" fill className="object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-900/90 to-navy-900/70" />
      </div>
      <Container className="relative py-20">
        <nav aria-label="Breadcrumb" className="mb-4 text-sm text-navy-300">
          <Link href="/" className="hover:text-white">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-white">{service.name}</span>
        </nav>
        <h1 className="max-w-2xl text-3xl font-bold text-white sm:text-4xl lg:text-5xl">{service.name}</h1>
        <p className="mt-4 max-w-2xl text-lg text-navy-100">{service.shortSummary}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <InquiryTriggerButton variant="cta" service={service.slug}>
            Get a Quote
          </InquiryTriggerButton>
          <Button variant="outline" href={CALL_HREF} className="border-white text-white hover:bg-white hover:text-navy-900">
            <Phone className="h-4 w-4" aria-hidden="true" /> Call Now
          </Button>
          <Button variant="outline" href={WHATSAPP_HREF} className="border-white text-white hover:bg-white hover:text-navy-900">
            <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
          </Button>
        </div>
      </Container>
    </section>
  );
}
