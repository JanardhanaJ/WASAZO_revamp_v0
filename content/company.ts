import { CompanyInfo } from './types';

export const company: CompanyInfo = {
  legalName: 'WASAZO Cleaning Services LLP',
  llpin: 'ACR-9404',
  pan: 'AAFFW4016P',
  founded: '2025',
  hours: '24/7 Emergency Service',
  phones: ['9900150496', '9900150594'],
  whatsappNumber: '9900150496',
  email: 'connect@wasazo.com',
  website: 'www.wasazo.com',
  addresses: [
    {
      label: 'Amruthahalli (Operations)',
      lines: [
        '#160, 3rd Floor, Ramamurthy Nilaya',
        'Near Talakaveri Layout, 1st Main, 2nd Cross',
        'Amruthahalli, Bengaluru – 560092',
      ],
      isPrimary: true,
    },
    {
      label: 'Srinivasapur (Registered Address)',
      lines: ['#13, Near Sriram Finance Godown', 'Srinivasapur, Bengaluru – 560064'],
      isPrimary: false,
    },
  ],
  differentiators: [
    {
      title: 'Certified & Trained Professionals',
      description:
        'Every technician is trained and equipped with full safety gear, including oxygen masks for confined-space work.',
      icon: 'ShieldCheck',
    },
    {
      title: '24/7 Emergency Service',
      description:
        'Round-the-clock availability with emergency response teams deployed for urgent cleaning and overflow situations.',
      icon: 'Clock',
    },
    {
      title: 'Modern Equipment & Suction Tankers',
      description:
        'Vacuum pumps, high-pressure jets, UV radiation tools, and dedicated suction tankers for large-scale jobs.',
      icon: 'Wrench',
    },
    {
      title: 'Transparent, Affordable Pricing',
      description:
        'Custom quotes after a free site assessment, with no hidden charges. Best value guaranteed.',
      icon: 'BadgeIndianRupee',
    },
    {
      title: 'Eco-Safe Disposal Practices',
      description:
        'Environmentally responsible cleaning agents, safe for drinking water systems, with waste disposed of properly.',
      icon: 'Leaf',
    },
    {
      title: 'Registered LLP',
      description: `Legally registered company (LLPIN: ${'ACR-9404'}), giving clients accountability and a professional service guarantee.`,
      icon: 'FileCheck2',
    },
  ],
};
