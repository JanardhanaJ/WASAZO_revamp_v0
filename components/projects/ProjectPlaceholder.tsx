import { ImageOff } from 'lucide-react';
import { Project } from '@/content/types';
import { services } from '@/content/services';

export function ProjectPlaceholder({ project }: { project: Project }) {
  const service = services[project.serviceSlug];

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-dashed border-navy-200 bg-navy-50/60">
      <div className="flex h-48 flex-col items-center justify-center gap-2 text-navy-400">
        <ImageOff className="h-8 w-8" aria-hidden="true" />
        <span className="text-xs font-medium uppercase tracking-wide">Photos coming soon</span>
      </div>
      <div className="p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-aqua-600">{service?.name}</p>
        <h3 className="mt-1 font-semibold text-navy-900">{project.title}</h3>
        {project.locationLabel && <p className="mt-1 text-sm text-navy-500">{project.locationLabel}</p>}
        {project.summary && <p className="mt-3 text-sm text-navy-600">{project.summary}</p>}
      </div>
    </div>
  );
}
