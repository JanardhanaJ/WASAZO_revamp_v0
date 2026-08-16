import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProjectsGallery } from '@/components/projects/ProjectsGallery';
import { projects } from '@/content/projects';
import { buildMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = buildMetadata({
  title: 'Real Projects',
  description:
    'Browse WASAZO\'s septic, sewage, sump, and pool cleaning projects across Bengaluru, filterable by service type.',
  path: '/projects/',
});

export default function ProjectsPage() {
  return (
    <main className="py-16">
      <Container>
        <SectionHeading
          eyebrow="Proof of Work"
          title="Real Projects"
          description="We're building out our before/during/after project gallery with real site photography as jobs are completed and documented. Entries without photos yet are clearly marked below."
          align="left"
        />
        <div className="mt-12">
          <ProjectsGallery projects={projects} />
        </div>
      </Container>
    </main>
  );
}
