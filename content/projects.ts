import { Project } from './types';

// No real before/during/after project photography has been supplied yet.
// Every entry is isPlaceholder:true so ProjectCard renders a clearly-labeled
// placeholder instead of a stock/fabricated photo standing in as "proof."
export const projects: Project[] = [
  {
    id: 'proj-1',
    title: 'Septic Tank Cleaning — Residential Villa',
    serviceSlug: 'septic-tank-cleaning-bangalore',
    clusterSlug: 'north-bengaluru',
    locationLabel: 'Amruthahalli',
    images: {},
    isPlaceholder: true,
    summary: 'Full desludging and disinfection for an independent residential villa.',
  },
  {
    id: 'proj-2',
    title: 'Water Sump Cleaning — Apartment Complex',
    serviceSlug: 'water-sump-cleaning-bangalore',
    clusterSlug: 'east-bengaluru',
    locationLabel: 'Whitefield',
    images: {},
    isPlaceholder: true,
    summary: 'Sludge and algae removal with UV disinfection for a gated community sump.',
  },
  {
    id: 'proj-3',
    title: 'Swimming Pool Deep Clean — Hotel',
    serviceSlug: 'swimming-pool-cleaning-bangalore',
    clusterSlug: 'south-bengaluru',
    locationLabel: 'HSR Layout',
    images: {},
    isPlaceholder: true,
    summary: 'Full drain, scrub, and chemical rebalancing for a hospitality pool.',
  },
  {
    id: 'proj-4',
    title: 'Emergency Sewage Overflow Response',
    serviceSlug: 'sewage-cleaning-bangalore',
    clusterSlug: 'central-west-bengaluru',
    locationLabel: 'Rajajinagar',
    images: {},
    isPlaceholder: true,
    summary: '24/7 emergency dispatch to clear a blocked sewage line and prevent overflow.',
  },
  {
    id: 'proj-5',
    title: 'STP Tank Desludging — Corporate Campus',
    serviceSlug: 'stp-tank-cleaning-bangalore',
    clusterSlug: 'east-bengaluru',
    locationLabel: 'Marathahalli',
    images: {},
    isPlaceholder: true,
    summary: 'Scheduled STP chamber cleaning as part of an ongoing AMC.',
  },
  {
    id: 'proj-6',
    title: 'Septic Tank Installation — New Construction',
    serviceSlug: 'septic-tank-installation-bangalore',
    clusterSlug: 'south-bengaluru',
    locationLabel: 'JP Nagar',
    images: {},
    isPlaceholder: true,
    summary: 'Site-assessed septic tank installation for a new independent home.',
  },
];
