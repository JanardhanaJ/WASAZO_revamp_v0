import { Icon } from '@/components/ui/Icon';
import { Industry } from '@/content/types';

export function IndustryCard({ industry }: { industry: Industry }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-navy-100 bg-white p-6 text-center shadow-sm">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-aqua-50 text-aqua-600">
        <Icon name={industry.icon} className="h-6 w-6" />
      </div>
      <h3 className="mt-4 font-semibold text-navy-900">{industry.name}</h3>
      <p className="mt-2 text-sm text-navy-600">{industry.description}</p>
    </div>
  );
}
