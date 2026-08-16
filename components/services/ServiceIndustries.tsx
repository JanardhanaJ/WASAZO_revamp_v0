import { Icon } from '@/components/ui/Icon';
import { industries } from '@/content/industries';
import { Service } from '@/content/types';

export function ServiceIndustries({ service }: { service: Service }) {
  const targetIndustries = industries.filter((industry) => service.targetIndustries.includes(industry.slug));

  if (targetIndustries.length === 0) return null;

  return (
    <div>
      <h2 className="text-2xl font-bold text-navy-900">Who This Service Is For</h2>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {targetIndustries.map((industry) => (
          <div key={industry.slug} className="flex items-center gap-2 rounded-xl border border-navy-100 p-3">
            <Icon name={industry.icon} className="h-5 w-5 flex-shrink-0 text-aqua-600" />
            <span className="text-sm font-medium text-navy-800">{industry.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
