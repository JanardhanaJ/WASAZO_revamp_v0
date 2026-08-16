import Image from 'next/image';
import { Project } from '@/content/types';
import { services } from '@/content/services';
import { ProjectPlaceholder } from './ProjectPlaceholder';

export function ProjectCard({ project }: { project: Project }) {
  if (project.isPlaceholder || !project.images.after) {
    return <ProjectPlaceholder project={project} />;
  }

  const service = services[project.serviceSlug];

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-sm">
      <div className="relative h-48 w-full">
        <Image src={project.images.after} alt={project.title} fill className="object-cover" />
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
