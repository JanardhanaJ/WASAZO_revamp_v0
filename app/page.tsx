import { Hero } from '@/components/home/Hero';
import { TrustStrip } from '@/components/home/TrustStrip';
import { ServicesGrid } from '@/components/home/ServicesGrid';
import { WhyWasazo } from '@/components/home/WhyWasazo';
import { IndustriesGrid } from '@/components/home/IndustriesGrid';
import { ProcessSteps } from '@/components/home/ProcessSteps';
import { RealProjectsSection } from '@/components/home/RealProjectsSection';
import { EquipmentSection } from '@/components/home/EquipmentSection';
import { WasteManagementSection } from '@/components/home/WasteManagementSection';
import { Testimonials } from '@/components/home/Testimonials';
import { ServiceAreasSection } from '@/components/home/ServiceAreasSection';
import { FAQSection } from '@/components/home/FAQSection';
import { FinalCTA } from '@/components/home/FinalCTA';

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
      <RealProjectsSection />
      <EquipmentSection />
      <WasteManagementSection />
      <Testimonials />
      <ServiceAreasSection />
      <FAQSection />
      <FinalCTA />
    </main>
  );
}
