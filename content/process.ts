import { ProcessStep } from './types';

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: 'Booking & Assessment',
    description:
      'Call, WhatsApp, or book online. Our team visits and assesses your site within 24 hours.',
    icon: 'CalendarCheck',
  },
  {
    step: 2,
    title: 'Customized Quote',
    description:
      'Transparent pricing provided upfront, tailored to your tank type and size. No hidden charges.',
    icon: 'FileText',
  },
  {
    step: 3,
    title: 'Professional Cleaning',
    description:
      'Our certified team arrives with modern equipment — vacuum pumps, high-pressure jets, and UV tools.',
    icon: 'Wrench',
  },
  {
    step: 4,
    title: 'Disinfection & Safety',
    description:
      'Eco-safe anti-bacterial agents are applied, safety gear is used throughout, and all waste is disposed of responsibly.',
    icon: 'ShieldCheck',
  },
  {
    step: 5,
    title: 'Quality Inspection',
    description:
      'A final check and handover, with water quality verified and a service report provided to you.',
    icon: 'ClipboardCheck',
  },
];
