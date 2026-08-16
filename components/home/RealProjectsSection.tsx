import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProjectsGallery } from '@/components/projects/ProjectsGallery';
import { projects } from '@/content/projects';

export function RealProjectsSection() {
  const featuredProjects = projects.slice(0, 3);

  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          eyebrow="Proof of Work"
          title="Real Projects"
          description="We're building out our before/during/after project gallery. Every entry below will be replaced with real site photography as jobs are completed and documented."
        />
        <div className="mt-12">
          <ProjectsGallery projects={featuredProjects} filterable={false} />
        </div>
        <div className="mt-8 text-center">
          <Link href="/projects/" className="inline-flex items-center gap-1 text-sm font-semibold text-aqua-600 hover:text-aqua-700">
            View All Projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
