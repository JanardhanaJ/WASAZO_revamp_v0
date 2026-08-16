import { Accordion } from '@/components/ui/Accordion';
import { Service } from '@/content/types';

export function ServiceFaq({ service }: { service: Service }) {
  if (service.faq.length === 0) return null;

  return (
    <div>
      <h2 className="text-2xl font-bold text-navy-900">Frequently Asked Questions</h2>
      <div className="mt-6">
        <Accordion items={service.faq} />
      </div>
    </div>
  );
}
