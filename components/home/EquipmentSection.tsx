import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Icon } from '@/components/ui/Icon';

const equipment = [
  {
    title: 'Vacuum Suction Pumps',
    description: 'High-capacity pumps for desludging septic tanks, sumps, and STP chambers.',
    icon: 'Wrench',
  },
  {
    title: 'High-Pressure Jetting Machines',
    description: 'Clear blockages and clean pipe walls in sewage and drainage lines.',
    icon: 'Wrench',
  },
  {
    title: 'Suction Tankers',
    description: 'Dedicated tankers for large-volume waste removal and safe transportation.',
    icon: 'FileCheck2',
  },
  {
    title: 'UV Radiation Tools',
    description: 'Used in water sump disinfection to support potable-water-safe cleaning.',
    icon: 'ShieldCheck',
  },
  {
    title: 'Camera Inspection Equipment',
    description: 'Diagnoses structural issues in septic tanks and sewage lines before repair work.',
    icon: 'ClipboardCheck',
  },
  {
    title: 'Full Safety Gear',
    description: 'Oxygen masks and protective equipment for confined-space and hazardous work.',
    icon: 'Leaf',
  },
];

export function EquipmentSection() {
  return (
    <section className="bg-navy-50/60 py-20">
      <Container>
        <SectionHeading
          eyebrow="Equipment & Capabilities"
          title="Built for the Job, Not Improvised"
        />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {equipment.map((item) => (
            <div key={item.title} className="rounded-2xl border border-navy-100 bg-white p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-900 text-white">
                <Icon name={item.icon} className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-semibold text-navy-900">{item.title}</h3>
              <p className="mt-2 text-sm text-navy-600">{item.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
