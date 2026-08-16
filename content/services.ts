import { Service, ServiceSlug } from './types';

export const services: Record<ServiceSlug, Service> = {
  'septic-tank-cleaning-bangalore': {
    slug: 'septic-tank-cleaning-bangalore',
    category: 'septic',
    name: 'Septic Tank Cleaning',
    shortSummary: 'Complete desludging, dewatering, and disinfection for residential and commercial septic tanks.',
    heroImage: '/images/stock/septic-tank-cleaning-services.jpg',
    intro:
      'Regular septic tank cleaning keeps your system running safely and prevents overflow, odor, and drainage failures. Our team handles routine cleaning and sludge removal for homes, apartments, and commercial properties across Bengaluru.',
    whatsIncluded: [
      'Complete desludging and dewatering',
      'High-pressure jet cleaning of tank walls and outlets',
      'Vacuum suction removal of accumulated sludge',
      'Anti-bacterial disinfection after cleaning',
      'Visual inspection for cracks or blockages',
    ],
    equipment: ['Vacuum suction pumps', 'High-pressure jetting machines', 'Suction tankers', 'Safety gear including oxygen masks'],
    targetIndustries: ['residential', 'apartments', 'hospitality', 'commercial-industrial'],
    faq: [
      {
        id: 'how-often',
        question: 'How often should a septic tank be cleaned?',
        answer:
          'Most residential septic tanks need cleaning every 1–3 years depending on tank size and household usage. Larger commercial or apartment systems often need more frequent service — our team can recommend a schedule after a free site assessment.',
        category: 'service-specific',
      },
      {
        id: 'signs',
        question: 'What are the signs my septic tank needs cleaning?',
        answer:
          'Slow drains, foul odors near the tank or drains, gurgling sounds in pipes, and standing water near the tank area are common signs it is time for a cleaning.',
        category: 'service-specific',
      },
    ],
    seo: {
      title: 'Septic Tank Cleaning in Bangalore',
      description:
        'Professional septic tank cleaning in Bangalore — desludging, vacuum suction, and disinfection for homes and businesses. 24/7 emergency service.',
    },
    relatedServices: ['septic-tank-pumping-bangalore', 'septic-tank-installation-bangalore', 'sewage-tanker-services-bangalore'],
  },

  'septic-tank-installation-bangalore': {
    slug: 'septic-tank-installation-bangalore',
    category: 'septic',
    name: 'Septic Tank Installation',
    shortSummary: 'New septic tank installation and construction, plus repair and maintenance of existing systems.',
    heroImage: '/images/stock/septic-tank-installation.png',
    intro:
      'Whether you are building a new property or replacing an aging system, we design and install septic tanks sized correctly for your property and household load, and handle repair and maintenance for systems already in place.',
    whatsIncluded: [
      'Site assessment and tank sizing',
      'Residential and commercial septic tank installation',
      'Repair and maintenance of existing tanks',
      'Camera inspection to diagnose structural issues',
      'Post-installation testing and handover report',
    ],
    equipment: ['Excavation and construction tools', 'Camera inspection equipment', 'Standard masonry and plumbing tools'],
    targetIndustries: ['residential', 'apartments', 'commercial-industrial'],
    faq: [
      {
        id: 'sizing',
        question: 'How is a septic tank sized for my property?',
        answer:
          'Tank size depends on the number of occupants or units, daily water usage, and soil conditions. We assess your site and recommend a tank size that meets your household or building\'s needs.',
        category: 'service-specific',
      },
      {
        id: 'timeline',
        question: 'How long does installation take?',
        answer:
          'Timelines vary by tank size and site conditions. We provide a clear project timeline as part of your quote after the site visit.',
        category: 'process',
      },
    ],
    seo: {
      title: 'Septic Tank Installation in Bangalore',
      description:
        'Residential and commercial septic tank installation, construction, and repair in Bangalore. Camera inspection and transparent quotes.',
    },
    relatedServices: ['septic-tank-cleaning-bangalore', 'septic-tank-pumping-bangalore'],
  },

  'septic-tank-pumping-bangalore': {
    slug: 'septic-tank-pumping-bangalore',
    category: 'septic',
    name: 'Septic Tank Pumping & Waste Disposal',
    shortSummary: 'Emergency unclogging, pumping, and safe transportation of septic waste.',
    heroImage: '/images/stock/septic-tank-pumping.jpg.webp',
    intro:
      'When a septic tank is full or blocked, fast pumping prevents overflow and property damage. Our tankers handle emergency unclogging, routine pumping, and safe transportation of septic waste for disposal.',
    whatsIncluded: [
      'Emergency unclogging and blockage clearing',
      'Full tank pumping via suction tankers',
      'Safe septic waste transportation',
      'Post-pumping inspection',
    ],
    equipment: ['Suction tankers', 'High-capacity vacuum pumps', 'Blockage-clearing rods and jetting tools'],
    targetIndustries: ['residential', 'apartments', 'hospitality', 'commercial-industrial'],
    faq: [
      {
        id: 'emergency-response',
        question: 'How fast can you respond to an overflow emergency?',
        answer:
          'We run a 24/7 emergency line for overflow and blockage situations. Call or WhatsApp us and our team will prioritize dispatch to your site.',
        category: 'process',
      },
    ],
    seo: {
      title: 'Septic Tank Pumping & Emergency Unclogging in Bangalore',
      description:
        'Emergency septic tank pumping, unclogging, and waste transportation in Bangalore. Suction tankers, 24/7 response.',
    },
    relatedServices: ['septic-tank-cleaning-bangalore', 'sewage-tanker-services-bangalore'],
  },

  'sewage-cleaning-bangalore': {
    slug: 'sewage-cleaning-bangalore',
    category: 'sewage-drainage',
    name: 'Sewage Cleaning',
    shortSummary: 'Sewage line cleaning and emergency overflow handling for residential and commercial properties.',
    heroImage: '/images/stock/drain-camera.webp',
    intro:
      'Sewage backups and overflows are urgent problems. We clean sewage lines, clear blockages, and respond quickly to overflow emergencies to restore safe, hygienic conditions.',
    whatsIncluded: [
      'Sewage line cleaning',
      'Sanitary pipe blockage removal',
      'Emergency sewage overflow handling',
      'Post-cleaning disinfection',
    ],
    equipment: ['High-pressure jetting machines', 'Vacuum suction tankers', 'Drain rods and blockage-clearing tools'],
    targetIndustries: ['residential', 'apartments', 'hospitality', 'hospitals-institutions', 'commercial-industrial'],
    faq: [
      {
        id: 'difference',
        question: 'What is the difference between sewage cleaning and septic tank cleaning?',
        answer:
          'Septic tank cleaning empties and services an on-site holding/treatment tank, while sewage cleaning addresses the pipes and lines that carry wastewater away from your property. Many properties need both services on a regular basis.',
        category: 'general',
      },
    ],
    seo: {
      title: 'Sewage Cleaning Services in Bangalore',
      description:
        'Sewage line cleaning, blockage removal, and emergency overflow handling in Bangalore. Fast response, modern jetting equipment.',
    },
    relatedServices: ['drainage-cleaning-bangalore', 'chamber-cleaning-bangalore', 'sewage-tanker-services-bangalore'],
  },

  'drainage-cleaning-bangalore': {
    slug: 'drainage-cleaning-bangalore',
    category: 'sewage-drainage',
    name: 'Drainage Cleaning',
    shortSummary: 'Blockage removal and jet-cleaning for stormwater and wastewater drainage lines.',
    heroImage: '/images/stock/drain-camera.webp',
    intro:
      'Blocked drains lead to waterlogging and property damage, especially during Bengaluru\'s monsoon season. We clear and clean drainage lines to keep water flowing and prevent backups.',
    whatsIncluded: [
      'Drainage line inspection',
      'High-pressure jet cleaning',
      'Blockage and debris removal',
      'Preventive maintenance recommendations',
    ],
    equipment: ['High-pressure jetting machines', 'Drain cameras for inspection', 'Suction tankers'],
    targetIndustries: ['residential', 'apartments', 'commercial-industrial', 'corporate-it-parks'],
    faq: [],
    seo: {
      title: 'Drainage Cleaning Services in Bangalore',
      description:
        'Professional drainage line cleaning and blockage removal in Bangalore. High-pressure jetting for homes and businesses.',
    },
    relatedServices: ['sewage-cleaning-bangalore', 'chamber-cleaning-bangalore'],
  },

  'chamber-cleaning-bangalore': {
    slug: 'chamber-cleaning-bangalore',
    category: 'sewage-drainage',
    name: 'Chamber Cleaning',
    shortSummary: 'Cleaning and desilting of inspection and sewage chambers.',
    heroImage: '/images/stock/drain-camera.webp',
    intro:
      'Inspection and sewage chambers collect silt and waste over time, reducing flow capacity. We desilt and clean chambers to keep your drainage network functioning correctly.',
    whatsIncluded: [
      'Chamber desilting and cleaning',
      'Removal of accumulated debris and sludge',
      'Structural check of chamber covers and walls',
    ],
    equipment: ['Vacuum suction pumps', 'Manual desilting tools', 'Safety gear for confined-space entry'],
    targetIndustries: ['apartments', 'commercial-industrial', 'corporate-it-parks'],
    faq: [],
    seo: {
      title: 'Chamber Cleaning Services in Bangalore',
      description:
        'Sewage and inspection chamber cleaning and desilting in Bangalore for apartments, offices, and industrial sites.',
    },
    relatedServices: ['drainage-cleaning-bangalore', 'sewage-cleaning-bangalore'],
  },

  'stp-tank-cleaning-bangalore': {
    slug: 'stp-tank-cleaning-bangalore',
    category: 'stp',
    name: 'STP (Sewage Treatment Plant) Tank Cleaning',
    shortSummary: 'Cleaning and desludging of sewage treatment plant tanks and chambers.',
    heroImage: '/images/stock/tank-cleaning.jpg',
    intro:
      'STP tanks need periodic cleaning to keep treatment processes working efficiently. We clean treatment chambers and remove accumulated sludge for apartment complexes, hotels, and industrial facilities running their own STP.',
    whatsIncluded: [
      'STP chamber cleaning and desludging',
      'Removal of accumulated solid waste',
      'Visual inspection of tank condition',
      'Coordination with your facility/maintenance team on scheduling',
    ],
    equipment: ['Vacuum suction tankers', 'High-pressure jetting tools', 'Confined-space safety equipment'],
    targetIndustries: ['apartments', 'hospitality', 'commercial-industrial', 'corporate-it-parks'],
    faq: [],
    seo: {
      title: 'STP Tank Cleaning Services in Bangalore',
      description:
        'Sewage Treatment Plant (STP) tank cleaning and desludging in Bangalore for apartments, hotels, and industrial facilities.',
    },
    relatedServices: ['sewage-cleaning-bangalore', 'amc-maintenance-services-bangalore'],
  },

  'water-sump-cleaning-bangalore': {
    slug: 'water-sump-cleaning-bangalore',
    category: 'sump-tank',
    name: 'Water Sump Cleaning',
    shortSummary: 'Sludge and algae removal, UV treatment, and disinfection for underground water sumps.',
    heroImage: '/images/stock/tank-cleaning.jpg',
    intro:
      'Underground water sumps accumulate sediment and algae over time, affecting water quality. We clean and disinfect sumps to keep stored water safe for household or facility use.',
    whatsIncluded: [
      'Complete sump draining and scrubbing',
      'Sludge and algae removal',
      'UV radiation treatment',
      'Eco-safe disinfection for potable-water compliance',
    ],
    equipment: ['Vacuum pumps', 'UV radiation tools', 'Eco-safe disinfectants', 'Scrubbing and cleaning equipment'],
    targetIndustries: ['residential', 'apartments', 'hospitality', 'schools-colleges', 'commercial-industrial'],
    faq: [
      {
        id: 'sump-frequency',
        question: 'How often should a water sump be cleaned?',
        answer:
          'We recommend cleaning residential sumps every 6–12 months, and more frequently for high-usage apartment or commercial sumps, to maintain water quality.',
        category: 'service-specific',
      },
    ],
    seo: {
      title: 'Water Sump Cleaning in Bangalore',
      description:
        'Underground water sump cleaning, sludge removal, and UV disinfection in Bangalore for homes, apartments, and businesses.',
    },
    relatedServices: ['overhead-tank-cleaning-bangalore', 'amc-maintenance-services-bangalore'],
  },

  'overhead-tank-cleaning-bangalore': {
    slug: 'overhead-tank-cleaning-bangalore',
    category: 'sump-tank',
    name: 'Overhead Tank Cleaning & Repair',
    shortSummary: 'Cleaning, leak detection, and waterproofing for overhead water storage tanks.',
    heroImage: '/images/stock/tank-cleaning.jpg',
    intro:
      'Overhead tanks need regular cleaning to prevent sediment buildup and contamination, along with periodic checks for leaks and cracks. We handle both cleaning and repair work.',
    whatsIncluded: [
      'Overhead tank draining and cleaning',
      'Sludge removal and disinfection',
      'Leak detection and crack sealing',
      'Waterproofing where required',
    ],
    equipment: ['Vacuum pumps', 'Waterproofing materials', 'Leak-detection tools', 'Eco-safe disinfectants'],
    targetIndustries: ['residential', 'apartments', 'hospitality', 'commercial-industrial'],
    faq: [],
    seo: {
      title: 'Overhead Tank Cleaning & Repair in Bangalore',
      description:
        'Overhead water tank cleaning, leak detection, crack sealing, and waterproofing services in Bangalore.',
    },
    relatedServices: ['water-sump-cleaning-bangalore', 'amc-maintenance-services-bangalore'],
  },

  'swimming-pool-cleaning-bangalore': {
    slug: 'swimming-pool-cleaning-bangalore',
    category: 'pool',
    name: 'Swimming Pool Cleaning & Maintenance',
    shortSummary: 'Full pool drain and scrub, chemical balancing, and filter/tile/algae cleaning.',
    heroImage: '/images/stock/pool-cleaning.webp',
    intro:
      'Keeping a pool clean and chemically balanced takes consistent, expert attention. We offer both deep cleaning and regular maintenance contracts for residential and commercial pools.',
    whatsIncluded: [
      'Full pool drain and scrub',
      'Water chemical balancing (pH, chlorine)',
      'Filter, tile, and algae cleaning',
      'Weekly and monthly maintenance packages',
    ],
    equipment: ['Pool vacuums and scrubbing tools', 'Water testing kits', 'Filter servicing equipment'],
    targetIndustries: ['residential', 'hospitality', 'recreational'],
    faq: [
      {
        id: 'maintenance-frequency',
        question: 'How often does a pool need professional cleaning?',
        answer:
          'Most residential pools benefit from weekly maintenance visits, while high-usage commercial or hospitality pools often need more frequent servicing. We offer weekly and monthly contract options.',
        category: 'service-specific',
      },
    ],
    seo: {
      title: 'Swimming Pool Cleaning & Maintenance in Bangalore',
      description:
        'Residential and commercial swimming pool cleaning, chemical balancing, and maintenance contracts in Bangalore.',
    },
    relatedServices: ['amc-maintenance-services-bangalore'],
  },

  'sewage-tanker-services-bangalore': {
    slug: 'sewage-tanker-services-bangalore',
    category: 'sewage-drainage',
    name: 'Sewage Tanker Services',
    shortSummary: 'Suction tanker dispatch for large-scale septic and sewage waste removal and transportation.',
    heroImage: '/images/stock/septic-tank-pumping.jpg.webp',
    intro:
      'For large properties, apartment complexes, and emergency situations, our suction tankers handle high-volume septic and sewage waste removal, with safe transportation for disposal.',
    whatsIncluded: [
      'Suction tanker dispatch for large-volume jobs',
      'Septic and sewage waste transportation',
      'Emergency and scheduled tanker service',
    ],
    equipment: ['Suction tankers', 'High-capacity vacuum pumps'],
    targetIndustries: ['apartments', 'hospitality', 'hospitals-institutions', 'commercial-industrial', 'corporate-it-parks'],
    faq: [],
    seo: {
      title: 'Sewage Tanker Services in Bangalore',
      description:
        'Suction tanker services for septic and sewage waste removal and transportation in Bangalore. Emergency and scheduled dispatch.',
    },
    relatedServices: ['septic-tank-pumping-bangalore', 'sewage-cleaning-bangalore'],
  },

  'amc-maintenance-services-bangalore': {
    slug: 'amc-maintenance-services-bangalore',
    category: 'amc',
    name: 'AMC — Annual Maintenance Contracts',
    shortSummary: 'Scheduled maintenance programs across septic, sump, sewage, and pool services.',
    heroImage: '/images/stock/tank-cleaning.jpg',
    intro:
      'An Annual Maintenance Contract keeps your septic, sump, sewage, and pool systems on a predictable, documented maintenance schedule — reducing the risk of emergencies and extending the life of your infrastructure.',
    whatsIncluded: [
      'Scheduled cleaning visits across the contract period',
      'Priority emergency response for AMC clients',
      'Documented service reports after each visit',
      'Tailored plans for residential, apartment, and commercial properties',
    ],
    equipment: ['Full equipment range across septic, sump, sewage, and pool services'],
    targetIndustries: ['residential', 'apartments', 'hospitality', 'hospitals-institutions', 'schools-colleges', 'commercial-industrial', 'corporate-it-parks', 'recreational'],
    faq: [
      {
        id: 'amc-scope',
        question: 'What is included in an AMC?',
        answer:
          'AMC scope is tailored to your property — typically covering scheduled septic/sump/sewage cleaning and, where relevant, pool maintenance, with priority response for emergencies during the contract period. We build the exact scope and schedule into your quote.',
        category: 'general',
      },
    ],
    seo: {
      title: 'AMC Maintenance Services in Bangalore',
      description:
        'Annual Maintenance Contracts for septic, sump, sewage, and pool cleaning in Bangalore. Scheduled visits, priority emergency response.',
    },
    relatedServices: ['septic-tank-cleaning-bangalore', 'water-sump-cleaning-bangalore', 'swimming-pool-cleaning-bangalore'],
  },
};

export const serviceList: Service[] = Object.values(services);
