'use client';

import { cn } from '@/lib/utils/cn';
import { ServiceSlug } from '@/content/types';
import { services } from '@/content/services';

export type ProjectFilterValue = ServiceSlug | 'all';

export function ProjectFilterBar({
  activeServices,
  value,
  onChange,
}: {
  activeServices: ServiceSlug[];
  value: ProjectFilterValue;
  onChange: (value: ProjectFilterValue) => void;
}) {
  const filters: ProjectFilterValue[] = ['all', ...activeServices];

  return (
    <div className="flex flex-wrap gap-2">
      {filters.map((filter) => (
        <button
          key={filter}
          type="button"
          onClick={() => onChange(filter)}
          className={cn(
            'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
            value === filter
              ? 'border-navy-900 bg-navy-900 text-white'
              : 'border-navy-200 text-navy-700 hover:border-navy-400'
          )}
        >
          {filter === 'all' ? 'All Services' : services[filter].name}
        </button>
      ))}
    </div>
  );
}
