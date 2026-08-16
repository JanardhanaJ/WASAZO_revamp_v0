import { Wrench } from 'lucide-react';
import { Service } from '@/content/types';

export function ServiceEquipment({ service }: { service: Service }) {
  return (
    <div className="rounded-2xl border border-navy-100 bg-navy-50/60 p-6">
      <h3 className="flex items-center gap-2 text-lg font-semibold text-navy-900">
        <Wrench className="h-5 w-5 text-aqua-600" aria-hidden="true" />
        Equipment We Use
      </h3>
      <ul className="mt-4 space-y-2 text-sm text-navy-700">
        {service.equipment.map((item) => (
          <li key={item}>• {item}</li>
        ))}
      </ul>
    </div>
  );
}
