'use client';

import { useMemo, useState } from 'react';
import { Project, ServiceSlug } from '@/content/types';
import { ProjectCard } from './ProjectCard';
import { ProjectFilterBar, ProjectFilterValue } from './ProjectFilterBar';

export function ProjectsGallery({ projects, filterable = true }: { projects: Project[]; filterable?: boolean }) {
  const [filter, setFilter] = useState<ProjectFilterValue>('all');

  const activeServices = useMemo(
    () => Array.from(new Set(projects.map((project) => project.serviceSlug))) as ServiceSlug[],
    [projects]
  );

  const filteredProjects = useMemo(
    () => (filter === 'all' ? projects : projects.filter((project) => project.serviceSlug === filter)),
    [projects, filter]
  );

  return (
    <div>
      {filterable && (
        <div className="mb-8">
          <ProjectFilterBar activeServices={activeServices} value={filter} onChange={setFilter} />
        </div>
      )}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
