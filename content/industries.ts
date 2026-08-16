import { Industry } from './types';

export const industries: Industry[] = [
  {
    slug: 'residential',
    name: 'Residential Homes',
    description:
      'Individual houses, villas, and independent homes across Bengaluru requiring septic and sump cleaning.',
    icon: 'Home',
  },
  {
    slug: 'apartments',
    name: 'Apartment Complexes',
    description:
      'Housing societies and gated communities with shared water systems and large septic infrastructure.',
    icon: 'Building2',
  },
  {
    slug: 'hospitality',
    name: 'Hotels & Hospitality',
    description:
      'Hotels, resorts, and restaurants with swimming pools and high-demand water storage systems.',
    icon: 'Hotel',
  },
  {
    slug: 'hospitals-institutions',
    name: 'Hospitals & Institutions',
    description: 'Healthcare facilities requiring compliance-grade sanitation services.',
    icon: 'HeartPulse',
  },
  {
    slug: 'schools-colleges',
    name: 'Schools & Colleges',
    description:
      'Educational institutions requiring regular, hygienic sanitation and water-tank maintenance.',
    icon: 'GraduationCap',
  },
  {
    slug: 'commercial-industrial',
    name: 'Commercial & Industrial',
    description: 'Factories and warehouses with large-scale sump, septic, and drainage systems.',
    icon: 'Factory',
  },
  {
    slug: 'corporate-it-parks',
    name: 'Corporate Offices & IT Parks',
    description:
      'Business campuses requiring scheduled maintenance and documented service records.',
    icon: 'Briefcase',
  },
  {
    slug: 'recreational',
    name: 'Recreational Facilities',
    description: 'Swimming clubs, gyms, and sports centers needing regular pool maintenance and water hygiene.',
    icon: 'Waves',
  },
];
