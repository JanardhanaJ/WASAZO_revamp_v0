import { Button } from '@/components/ui/Button';
import { InquiryTriggerButton } from '@/components/inquiry/InquiryTriggerButton';
import { Service } from '@/content/types';
import { CALL_HREF } from '@/lib/constants';

export function ServiceInlineCTA({ service }: { service: Service }) {
  return (
    <div className="flex flex-col items-center justify-between gap-6 rounded-2xl bg-navy-900 p-8 text-center sm:flex-row sm:text-left">
      <div>
        <h3 className="text-xl font-bold text-white">Need {service.name.toLowerCase()} in Bengaluru?</h3>
        <p className="mt-1 text-navy-200">Get a free site assessment and a transparent quote.</p>
      </div>
      <div className="flex flex-shrink-0 gap-3">
        <InquiryTriggerButton variant="cta" service={service.slug}>
          Get a Quote
        </InquiryTriggerButton>
        <Button variant="outline" href={CALL_HREF} className="border-white text-white hover:bg-white hover:text-navy-900">
          Call Now
        </Button>
      </div>
    </div>
  );
}
