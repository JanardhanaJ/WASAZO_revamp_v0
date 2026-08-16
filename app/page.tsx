import { Hero } from '@/components/home/Hero';
import { TrustStrip } from '@/components/home/TrustStrip';
import { ServicesGrid } from '@/components/home/ServicesGrid';
import { WhyWasazo } from '@/components/home/WhyWasazo';
import { IndustriesGrid } from '@/components/home/IndustriesGrid';
import { ProcessSteps } from '@/components/home/ProcessSteps';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <TrustStrip />
      <div id="services">
        <ServicesGrid />
      </div>
      <WhyWasazo />
      <IndustriesGrid />
      <ProcessSteps />
    </main>
  );
}
