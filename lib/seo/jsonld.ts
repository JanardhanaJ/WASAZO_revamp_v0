import { company } from '@/content/company';
import { serviceList } from '@/content/services';
import { Service, FAQItem } from '@/content/types';
import { SITE_URL } from '@/lib/constants';

export function buildLocalBusinessJsonLd() {
  const primaryAddress = company.addresses.find((address) => address.isPrimary) ?? company.addresses[0];

  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    name: company.legalName,
    url: SITE_URL,
    telephone: company.phones.map((phone) => `+91${phone}`),
    email: company.email,
    address: primaryAddress
      ? {
          '@type': 'PostalAddress',
          streetAddress: primaryAddress.lines.join(', '),
          addressLocality: 'Bengaluru',
          addressRegion: 'Karnataka',
          addressCountry: 'IN',
        }
      : undefined,
    areaServed: {
      '@type': 'City',
      name: 'Bengaluru',
    },
    openingHours: 'Mo-Su 00:00-23:59',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'WASAZO Services',
      itemListElement: serviceList.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.name,
          description: service.shortSummary,
          url: `${SITE_URL}/services/${service.slug}/`,
        },
      })),
    },
  };
}

export function buildServiceJsonLd(service: Service) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.seo.description,
    provider: {
      '@type': 'HomeAndConstructionBusiness',
      name: company.legalName,
      telephone: `+91${company.phones[0]}`,
    },
    areaServed: {
      '@type': 'City',
      name: 'Bengaluru',
    },
    url: `${SITE_URL}/services/${service.slug}/`,
  };
}

export function buildFaqJsonLd(items: FAQItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
