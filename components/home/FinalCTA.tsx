import { MessageCircle, Phone } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { InquiryTriggerButton } from '@/components/inquiry/InquiryTriggerButton';
import { CALL_HREF, WHATSAPP_HREF } from '@/lib/constants';

export function FinalCTA() {
  return (
    <section className="bg-navy-900 py-16">
      <Container className="text-center">
        <h2 className="text-3xl font-bold text-white">Ready to get started?</h2>
        <p className="mt-3 text-navy-200">
          Contact us today for a free site assessment and a transparent quote.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <InquiryTriggerButton variant="cta">Get a Quote</InquiryTriggerButton>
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
