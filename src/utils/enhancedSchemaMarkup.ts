// Enhanced Schema Markup Extensions for WASAZO

// FAQ Schema for common cleaning service questions
export const generateFAQSchema = () => {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How often should I clean my septic tank?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Septic tanks should be cleaned every 2-3 years depending on usage and tank size. Our WASAZO experts provide free inspections to assess your specific needs and recommend the optimal cleaning schedule."
        }
      },
      {
        "@type": "Question", 
        "name": "Do you provide emergency cleaning services?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, WASAZO provides 24/7 emergency septic tank and water sump cleaning services throughout Bangalore. Call us at 9900150496 or 9900150594 for immediate assistance with blocked drains or overflowing tanks."
        }
      },
      {
        "@type": "Question",
        "name": "What equipment do you use for cleaning?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "WASAZO uses modern high-pressure jet washing equipment, vacuum trucks, and eco-friendly cleaning solutions. Our certified technicians follow safety protocols and use camera inspection tools for thorough cleaning and maintenance."
        }
      },
      {
        "@type": "Question",
        "name": "How much does septic tank cleaning cost in Bangalore?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Septic tank cleaning costs vary based on tank size, location, and condition. WASAZO offers competitive rates starting from ₹3,000. Contact us for a free quote and inspection at 9900150496."
        }
      },
      {
        "@type": "Question",
        "name": "Do you handle waste disposal safely?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, WASAZO follows all environmental regulations for waste disposal. We transport septic waste to authorized treatment facilities and provide certificates of safe disposal for compliance."
        }
      }
    ]
  };
};

// Review Schema for customer testimonials
export const generateReviewSchema = () => {
  return {
    "@context": "https://schema.org",
    "@type": "Review",
    "itemReviewed": {
      "@type": "LocalBusiness",
      "name": "WASAZO - Professional Cleaning Services",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Talakaveri Layout, Amruthahalli",
        "addressLocality": "Bangalore",
        "addressRegion": "Karnataka",
        "addressCountry": "IN"
      }
    },
    "reviewRating": {
      "@type": "Rating",
      "ratingValue": "5",
      "bestRating": "5"
    },
    "author": {
      "@type": "Person",
      "name": "Satisfied Customer"
    },
    "reviewBody": "Excellent septic tank cleaning service. The WASAZO team was professional, punctual, and used modern equipment. Highly recommend for anyone in Bangalore needing reliable cleaning services."
  };
};

// Video Schema for service demonstrations
export const generateVideoSchema = (videoUrl: string, videoTitle: string) => {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "name": videoTitle,
    "description": "Professional cleaning service demonstration by WASAZO team",
    "thumbnailUrl": "https://wasazo.com/video-thumbnail.jpg",
    "uploadDate": "2024-10-01",
    "duration": "PT5M30S", // 5 minutes 30 seconds
    "contentUrl": videoUrl,
    "embedUrl": videoUrl,
    "publisher": {
      "@type": "Organization",
      "name": "WASAZO",
      "logo": {
        "@type": "ImageObject",
        "url": "https://wasazo.com/wasazologoc.png"
      }
    }
  };
};

// Product Schema for cleaning equipment/services
export const generateProductSchema = (productName: string, price: string, description: string) => {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": productName,
    "description": description,
    "brand": {
      "@type": "Brand",
      "name": "WASAZO"
    },
    "offers": {
      "@type": "Offer",
      "price": price,
      "priceCurrency": "INR",
      "availability": "https://schema.org/InStock",
      "seller": {
        "@type": "Organization",
        "name": "WASAZO"
      }
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "reviewCount": "50"
    }
  };
};

// HowTo Schema for DIY maintenance tips
export const generateHowToSchema = () => {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": "How to Maintain Your Septic Tank Between Professional Cleanings",
    "description": "Essential maintenance tips to keep your septic tank functioning properly between professional cleaning services.",
    "image": "https://wasazo.com/septic-maintenance-guide.jpg",
    "totalTime": "PT15M",
    "estimatedCost": {
      "@type": "MonetaryAmount",
      "currency": "INR",
      "value": "500"
    },
    "supply": [
      {
        "@type": "HowToSupply",
        "name": "Septic-safe toilet paper"
      },
      {
        "@type": "HowToSupply", 
        "name": "Bacterial additives"
      }
    ],
    "tool": [
      {
        "@type": "HowToTool",
        "name": "Water level indicator"
      }
    ],
    "step": [
      {
        "@type": "HowToStep",
        "name": "Monitor water usage",
        "text": "Reduce excessive water usage to prevent overwhelming your septic system. Fix leaky faucets and use water-efficient appliances."
      },
      {
        "@type": "HowToStep",
        "name": "Use septic-safe products",
        "text": "Only use biodegradable soaps and septic-safe toilet paper. Avoid harsh chemicals that can kill beneficial bacteria."
      },
      {
        "@type": "HowToStep",
        "name": "Regular inspections",
        "text": "Check for signs of backup, odors, or wet spots in your drain field. Contact WASAZO at 9900150496 for professional inspection."
      }
    ]
  };
};

// Event Schema for scheduled services
export const generateEventSchema = (eventDate: string, serviceType: string) => {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    "name": `${serviceType} Service Appointment`,
    "description": `Professional ${serviceType.toLowerCase()} service by WASAZO certified technicians`,
    "startDate": eventDate,
    "endDate": eventDate,
    "eventStatus": "https://schema.org/EventScheduled",
    "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
    "location": {
      "@type": "Place",
      "name": "Customer Location",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Bangalore",
        "addressRegion": "Karnataka",
        "addressCountry": "IN"
      }
    },
    "organizer": {
      "@type": "Organization",
      "name": "WASAZO",
      "telephone": "+91-9900150496",
      "url": "https://wasazo.com"
    },
    "offers": {
      "@type": "Offer",
      "price": "Contact for quote",
      "priceCurrency": "INR",
      "availability": "https://schema.org/InStock"
    }
  };
};

// Breadcrumb Schema for navigation
export const generateBreadcrumbSchema = (currentPage: string, currentUrl: string) => {
  const breadcrumbs = [
    { name: "Home", url: "https://wasazo.com/" },
    { name: "Services", url: "https://wasazo.com/services/" },
    { name: currentPage, url: currentUrl }
  ];

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbs.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  };
};

// Enhanced Service Schema with pricing and availability
export const generateEnhancedServiceSchema = (serviceName: string, description: string, startingPrice: string) => {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": serviceName,
    "description": description,
    "provider": {
      "@type": "LocalBusiness",
      "name": "WASAZO - Professional Cleaning Services",
      "telephone": ["+91-9900150496", "+91-9900150594"],
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Talakaveri Layout, Amruthahalli",
        "addressLocality": "Bangalore", 
        "addressRegion": "Karnataka",
        "addressCountry": "IN"
      }
    },
    "serviceType": "Cleaning Service",
    "serviceArea": {
      "@type": "Place",
      "name": "Bangalore, Karnataka, India"
    },
    "offers": {
      "@type": "Offer",
      "priceCurrency": "INR",
      "price": startingPrice,
      "priceSpecification": {
        "@type": "PriceSpecification",
        "priceCurrency": "INR",
        "price": startingPrice,
        "eligibleQuantity": {
          "@type": "QuantitativeValue",
          "minValue": 1,
          "unitText": "service"
        }
      },
      "availability": "https://schema.org/InStock",
      "validFrom": "2024-01-01",
      "validThrough": "2025-12-31",
      "availabilityStarts": "00:00",
      "availabilityEnds": "23:59"
    },
    "hoursAvailable": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      "opens": "00:00",
      "closes": "23:59"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "reviewCount": "25"
    }
  };
};

// Generate all enhanced schemas
export const generateAllEnhancedSchemas = (baseUrl: string = "https://wasazo.com") => {
  return {
    faqSchema: generateFAQSchema(),
    reviewSchema: generateReviewSchema(),
    videoSchema: generateVideoSchema(`${baseUrl}/service-video.mp4`, "Professional Septic Tank Cleaning Process"),
    howToSchema: generateHowToSchema(),
    eventSchema: generateEventSchema("2024-10-25T10:00:00+05:30", "Septic Tank Cleaning"),
    breadcrumbSchema: generateBreadcrumbSchema("Septic Tank Cleaning", `${baseUrl}/services/septic-tank-cleaning`),
    enhancedSepticSchema: generateEnhancedServiceSchema(
      "Septic Tank Cleaning & Pumping", 
      "Professional septic tank cleaning, sludge removal, and pumping services with modern equipment and certified technicians.",
      "3000"
    ),
    enhancedSumpSchema: generateEnhancedServiceSchema(
      "Water Sump Cleaning", 
      "Complete water sump and tank cleaning with high-pressure jet washing, disinfection, and quality assurance.",
      "2500"
    ),
    enhancedPoolSchema: generateEnhancedServiceSchema(
      "Swimming Pool Cleaning", 
      "Professional swimming pool cleaning and maintenance for residential and commercial properties with chemical balancing.",
      "4000"
    )
  };
};

export default {
  generateFAQSchema,
  generateReviewSchema,
  generateVideoSchema,
  generateProductSchema,
  generateHowToSchema,
  generateEventSchema,
  generateBreadcrumbSchema,
  generateEnhancedServiceSchema,
  generateAllEnhancedSchemas
};