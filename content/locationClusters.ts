import { ClusterSlug, LocationCluster } from './types';

export const locationClusters: Record<ClusterSlug, LocationCluster> = {
  'north-bengaluru': {
    slug: 'north-bengaluru',
    name: 'North Bengaluru',
    intro:
      'North Bengaluru covers a mix of established residential neighborhoods and newer developments near the airport corridor. We regularly service independent homes, apartment complexes, and commercial properties across this zone with septic, sump, and sewage cleaning.',
    localities: ['Yelahanka', 'Hebbal', 'Jalahalli', 'RT Nagar', 'Amruthahalli'],
    seo: {
      title: 'Septic & Sewage Cleaning Services in North Bengaluru',
      description:
        'WASAZO provides septic tank, sump, and sewage cleaning services across North Bengaluru, including Yelahanka, Hebbal, Jalahalli, RT Nagar, and Amruthahalli.',
    },
  },
  'east-bengaluru': {
    slug: 'east-bengaluru',
    name: 'East Bengaluru',
    intro:
      'East Bengaluru is home to major IT corridors and dense residential growth. Our team handles high-volume sump, septic, and STP cleaning for apartment complexes, corporate campuses, and independent homes across this zone.',
    localities: ['Whitefield', 'Marathahalli', 'KR Puram', 'Sarjapur Road'],
    seo: {
      title: 'Septic & Sewage Cleaning Services in East Bengaluru',
      description:
        'WASAZO provides septic tank, sump, and sewage cleaning services across East Bengaluru, including Whitefield, Marathahalli, KR Puram, and Sarjapur Road.',
    },
  },
  'south-bengaluru': {
    slug: 'south-bengaluru',
    name: 'South Bengaluru',
    intro:
      'South Bengaluru spans some of the city\'s most established residential layouts alongside fast-growing tech hubs. We serve homes, gated communities, and commercial establishments across this zone with septic, sewage, and pool maintenance services.',
    localities: ['JP Nagar', 'BTM Layout', 'Banashankari', 'Jayanagar', 'HSR Layout', 'Koramangala', 'Electronic City'],
    seo: {
      title: 'Septic & Sewage Cleaning Services in South Bengaluru',
      description:
        'WASAZO provides septic tank, sump, and sewage cleaning services across South Bengaluru, including JP Nagar, Jayanagar, BTM Layout, HSR Layout, Koramangala, and Electronic City.',
    },
  },
  'central-west-bengaluru': {
    slug: 'central-west-bengaluru',
    name: 'Central & West Bengaluru',
    intro:
      'Central and West Bengaluru include some of the city\'s oldest residential and commercial districts. We provide septic tank, sump, and drainage cleaning services for the older building infrastructure common across this zone.',
    localities: ['Malleshwaram', 'Rajajinagar', 'Yeshwantpur', 'Indiranagar'],
    seo: {
      title: 'Septic & Sewage Cleaning Services in Central & West Bengaluru',
      description:
        'WASAZO provides septic tank, sump, and sewage cleaning services across Central and West Bengaluru, including Malleshwaram, Rajajinagar, Yeshwantpur, and Indiranagar.',
    },
  },
};

export const locationClusterList: LocationCluster[] = Object.values(locationClusters);
