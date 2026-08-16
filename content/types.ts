export type ServiceSlug =
  | 'septic-tank-cleaning-bangalore'
  | 'septic-tank-installation-bangalore'
  | 'septic-tank-pumping-bangalore'
  | 'sewage-cleaning-bangalore'
  | 'drainage-cleaning-bangalore'
  | 'chamber-cleaning-bangalore'
  | 'stp-tank-cleaning-bangalore'
  | 'water-sump-cleaning-bangalore'
  | 'overhead-tank-cleaning-bangalore'
  | 'swimming-pool-cleaning-bangalore'
  | 'sewage-tanker-services-bangalore'
  | 'amc-maintenance-services-bangalore';

export type ServiceCategory = 'septic' | 'sewage-drainage' | 'sump-tank' | 'pool' | 'stp' | 'amc';

export type IndustrySlug =
  | 'residential'
  | 'apartments'
  | 'hospitality'
  | 'hospitals-institutions'
  | 'schools-colleges'
  | 'commercial-industrial'
  | 'corporate-it-parks'
  | 'recreational';

export type ClusterSlug =
  | 'north-bengaluru'
  | 'east-bengaluru'
  | 'south-bengaluru'
  | 'central-west-bengaluru';

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: 'general' | 'pricing' | 'process' | 'service-specific';
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  icon: string;
}

export interface Industry {
  slug: IndustrySlug;
  name: string;
  description: string;
  icon: string;
}

export interface Service {
  slug: ServiceSlug;
  category: ServiceCategory;
  name: string;
  shortSummary: string;
  heroImage: string;
  intro: string;
  whatsIncluded: string[];
  equipment: string[];
  targetIndustries: IndustrySlug[];
  faq: FAQItem[];
  seo: {
    title: string;
    description: string;
  };
  relatedServices?: ServiceSlug[];
}

export interface LocationCluster {
  slug: ClusterSlug;
  name: string;
  intro: string;
  localities: string[];
  seo: {
    title: string;
    description: string;
  };
}

export interface Project {
  id: string;
  title: string;
  serviceSlug: ServiceSlug;
  clusterSlug?: ClusterSlug;
  locationLabel?: string;
  images: { before?: string; during?: string; after?: string };
  isPlaceholder: boolean;
  summary?: string;
}

export interface Testimonial {
  id: string;
  authorName: string;
  organization?: string;
  quote: string;
  serviceSlug?: ServiceSlug;
  isPlaceholder: boolean;
}

export interface CompanyAddress {
  label: string;
  lines: string[];
  isPrimary: boolean;
}

export interface CompanyInfo {
  legalName: string;
  llpin: string;
  pan: string;
  founded: string;
  hours: string;
  phones: string[];
  whatsappNumber: string;
  email: string;
  website: string;
  addresses: CompanyAddress[];
  differentiators: { title: string; description: string; icon: string }[];
}
