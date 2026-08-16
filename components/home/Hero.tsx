import { Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { InquiryTriggerButton } from '@/components/inquiry/InquiryTriggerButton';
import { CALL_HREF, WHATSAPP_HREF } from '@/lib/constants';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-900 py-20 sm:py-28">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, rgba(56,182,255,0.4), transparent 40%), radial-gradient(circle at 80% 60%, rgba(0,153,247,0.35), transparent 45%)',
        }}
        aria-hidden="true"
      />
      <Container className="relative">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-aqua-300">
            Bengaluru · 24/7 Emergency Service
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Professional Septic, Sewage &amp; Infrastructure Cleaning Services in Bengaluru
          </h1>
          <p className="mt-6 text-lg text-navy-100">
            Septic tanks, water sumps, sewage &amp; drainage, STP, and swimming pools — cleaned,
            maintained, and repaired by a certified, equipped team, with transparent quotes and
            24/7 emergency response.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <InquiryTriggerButton variant="cta">
              Get a Quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </InquiryTriggerButton>
            <Button variant="outline" href={CALL_HREF} className="border-white text-white hover:bg-white hover:text-navy-900">
              <Phone className="h-4 w-4" aria-hidden="true" /> Call Now
            </Button>
            <Button variant="outline" href={WHATSAPP_HREF} className="border-white text-white hover:bg-white hover:text-navy-900">
              <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
