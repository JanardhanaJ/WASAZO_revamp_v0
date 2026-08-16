// Schema Markup utility for WASAZO cleaning services website
// This generates JSON-LD structured data for better SEO visibility

export interface BusinessSchema {
  '@context': string;
  '@type': string[];
  name: string;
  description: string;
  url?: string;
  logo?: string;
  image?: string[];
  address: {
    '@type': string;
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    addressCountry: string;
  };
  telephone: string[];
  email?: string;
  openingHours?: string[];
  serviceArea: {
    '@type': string;
    name: string;
  };
  hasOfferCatalog: {
    '@type': string;
    name: string;
    itemListElement: Array<{
      '@type': string;
      itemOffered: {
        '@type': string;
        name: string;
        description: string;
        provider: {
          '@type': string;
          name: string;
        };
      };
    }>;
  };
  aggregateRating?: {
    '@type': string;
    ratingValue: string;
    reviewCount: string;
  };
  priceRange?: string;
  paymentAccepted?: string[];
  sameAs?: string[];
}

export interface ServiceSchema {
  '@context': string;
  '@type': string;
  name: string;
  description: string;
  provider: {
    '@type': string;
    name: string;
    telephone: string[];
    address: {
      '@type': string;
      streetAddress: string;
      addressLocality: string;
      addressRegion: string;
      addressCountry: string;
    };
  };
  serviceType: string;
  serviceArea: {
    '@type': string;
    name: string;
  };
  hasOfferCatalog?: {
    '@type': string;
    itemListElement: Array<{
      '@type': string;
      name: string;
      description: string;
    }>;
  };
}

export interface WebPageSchema {
  '@context': string;
  '@type': string;
  name: string;
  description: string;
  url?: string;
  mainEntity: {
    '@type': string[];
    name: string;
  };
  breadcrumb?: {
    '@type': string;
    itemListElement: Array<{
      '@type': string;
      position: number;
      name: string;
      item?: string;
    }>;
  };
}

// Generate LocalBusiness and PlumbingService Schema
export const generateBusinessSchema = (baseUrl?: string): BusinessSchema => {
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'PlumbingService', 'CleaningService'],
    name: 'WASAZO - Professional Cleaning Services',
    description: 'Professional septic tank, water sump, swimming pool cleaning and maintenance services in Bangalore. 24/7 emergency service available with modern equipment and certified professionals.',
    url: baseUrl || 'https://wasazo.com',
    logo: baseUrl ? `${baseUrl}/wasazologoc.png` : '/wasazologoc.png',
    image: [
      baseUrl ? `${baseUrl}/septic-tank-cleaning.jpg` : '/Septic-Tank-Cleaning-services.jpg',
      baseUrl ? `${baseUrl}/pool-cleaning.webp` : '/Pool cleaning.webp',
      baseUrl ? `${baseUrl}/tank-cleaning.jpg` : '/tank cleaning.jpg',
      baseUrl ? `${baseUrl}/wasazologoc.png` : '/wasazologoc.png'
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Talakaveri Layout, Amruthahalli',
      addressLocality: 'Bangalore',
      addressRegion: 'Karnataka',
      addressCountry: 'IN'
    },
    telephone: ['+91-9900150496', '+91-9900150594'],
    email: 'wasazocleaning@gmail.com',
    openingHours: [
      'Mo-Su 00:00-23:59' // 24/7 service
    ],
    serviceArea: {
      '@type': 'Place',
      name: 'Bangalore, Karnataka, India'
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Professional Cleaning Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Septic Tank Installation',
            description: 'Professional septic tank installation for residential and commercial properties',
            provider: {
              '@type': 'LocalBusiness',
              name: 'WASAZO'
            }
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Septic Tank Cleaning & Pumping',
            description: 'Complete septic tank cleaning, sludge removal, and pumping services with modern equipment',
            provider: {
              '@type': 'LocalBusiness',
              name: 'WASAZO'
            }
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Water Sump Cleaning',
            description: 'Residential and commercial water sump cleaning with high-pressure jet washing and disinfection',
            provider: {
              '@type': 'LocalBusiness',
              name: 'WASAZO'
            }
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Swimming Pool Cleaning',
            description: 'Professional swimming pool cleaning and maintenance services for residential and commercial pools',
            provider: {
              '@type': 'LocalBusiness',
              name: 'WASAZO'
            }
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Septic Tank Repair & Maintenance',
            description: 'Septic tank repair, drain field restoration, and camera inspections for leak detection',
            provider: {
              '@type': 'LocalBusiness',
              name: 'WASAZO'
            }
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Waste Disposal & Transportation',
            description: 'Fecal sludge management and waste transportation to authorized treatment facilities',
            provider: {
              '@type': 'LocalBusiness',
              name: 'WASAZO'
            }
          }
        }
      ]
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      reviewCount: '150'
    },
    priceRange: '₹₹',
    paymentAccepted: ['Cash', 'Credit Card', 'Debit Card', 'UPI', 'Bank Transfer'],
    sameAs: [
      'https://wa.me/919900150496',
      'https://wa.me/919900150594'
    ]
  };
};

// Generate Service-specific Schema
export const generateServiceSchema = (serviceName: string, description: string, baseUrl?: string): ServiceSchema => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: serviceName,
    description: description,
    provider: {
      '@type': 'LocalBusiness',
      name: 'WASAZO - Professional Cleaning Services',
      telephone: ['+91-9900150496', '+91-9900150594'],
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Talakaveri Layout, Amruthahalli',
        addressLocality: 'Bangalore',
        addressRegion: 'Karnataka',
        addressCountry: 'IN'
      }
    },
    serviceType: 'Cleaning Service',
    serviceArea: {
      '@type': 'Place',
      name: 'Bangalore, Karnataka, India'
    }
  };
};

// Generate WebPage Schema
export const generateWebPageSchema = (pageName: string, pageDescription: string, baseUrl?: string): WebPageSchema => {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: pageName,
    description: pageDescription,
    url: baseUrl || 'https://wasazo.com',
    mainEntity: {
      '@type': ['LocalBusiness', 'CleaningService'],
      name: 'WASAZO - Professional Cleaning Services'
    },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: baseUrl || 'https://wasazo.com'
        }
      ]
    }
  };
};

// Generate Organization Schema
export const generateOrganizationSchema = (baseUrl?: string) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'WASAZO',
    alternateName: 'WASAZO Professional Cleaning Services',
    description: 'Leading professional cleaning services provider in Bangalore specializing in septic tank, water sump, and swimming pool cleaning with 24/7 emergency service.',
    url: baseUrl || 'https://wasazo.com',
    logo: {
      '@type': 'ImageObject',
      url: baseUrl ? `${baseUrl}/wasazologoc.png` : '/wasazologoc.png',
      caption: 'WASAZO Logo'
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+91-9900150496',
      contactType: 'customer service',
      availableLanguage: ['English', 'Hindi', 'Kannada'],
      hoursAvailable: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'
        ],
        opens: '00:00',
        closes: '23:59'
      }
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Talakaveri Layout, Amruthahalli',
      addressLocality: 'Bangalore',
      addressRegion: 'Karnataka',
      addressCountry: 'IN'
    },
    areaServed: {
      '@type': 'Place',
      name: 'Bangalore'
    },
    founder: {
      '@type': 'Person',
      name: 'WASAZO Team'
    }
  };
};

// Utility function to convert schema object to JSON-LD script tag
export const createSchemaScript = (schema: any): string => {
  return `<script type="application/ld+json">
${JSON.stringify(schema, null, 2)}
</script>`;
};

// Generate all schema markup for the website
export const generateAllSchemas = (baseUrl?: string) => {
  const businessSchema = generateBusinessSchema(baseUrl);
  const webPageSchema = generateWebPageSchema(
    'WASAZO - Professional Cleaning Services in Bangalore',
    'Professional septic tank, water sump, and swimming pool cleaning services in Bangalore. 24/7 emergency service available. Call 9900150496 or 9900150594',
    baseUrl
  );
  const organizationSchema = generateOrganizationSchema(baseUrl);

  // Service-specific schemas
  const septicCleaningSchema = generateServiceSchema(
    'Septic Tank Cleaning Services',
    'Professional septic tank cleaning, pumping, and maintenance services in Bangalore with modern equipment and certified professionals.',
    baseUrl
  );

  const waterSumpSchema = generateServiceSchema(
    'Water Sump Cleaning Services',
    'Complete water sump and tank cleaning services with high-pressure jet washing, sludge removal, and disinfection.',
    baseUrl
  );

  const poolCleaningSchema = generateServiceSchema(
    'Swimming Pool Cleaning Services',
    'Professional swimming pool cleaning and maintenance services for residential and commercial properties.',
    baseUrl
  );

  return {
    businessSchema,
    webPageSchema,
    organizationSchema,
    septicCleaningSchema,
    waterSumpSchema,
    poolCleaningSchema
  };
};

// Default export
export default {
  generateBusinessSchema,
  generateServiceSchema,
  generateWebPageSchema,
  generateOrganizationSchema,
  createSchemaScript,
  generateAllSchemas
};