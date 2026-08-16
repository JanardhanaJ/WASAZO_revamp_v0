import { CheckCircle2 } from 'lucide-react';
import { Service } from '@/content/types';

export function ServiceIncludes({ service }: { service: Service }) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-navy-900">What&apos;s Included</h2>
      <p className="mt-2 text-navy-600">{service.intro}</p>
      <ul className="mt-6 space-y-3">
        {service.whatsIncluded.map((item) => (
          <li key={item} className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-aqua-600" aria-hidden="true" />
            <span className="text-navy-700">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
