import React from 'react';
import Head from 'next/head';
import App from '../App';
import schemaUtils from '../utils/schemaMarkup';

export default function HomePage() {
  const schemas = schemaUtils.generateAllSchemas('https://wasazo.com');
  const { businessSchema, organizationSchema, webPageSchema, septicCleaningSchema, waterSumpSchema, poolCleaningSchema } = schemas;

  return (
    <>
      <Head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>WASAZO - Professional Cleaning Services in Bangalore</title>
        <meta name="description" content="WASAZO - Professional septic tank, water sump, and swimming pool cleaning services in Bangalore. 24/7 emergency service available. Call 9900150496 or 9900150594" />
        <meta name="keywords" content="septic tank cleaning, water sump cleaning, swimming pool cleaning, Bangalore, professional cleaning services, septic tank pumping" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://wasazo.com" />

        {/* Google Analytics / Ads scripts preserved from original site */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-2TE2C426NG"></script>
        <script dangerouslySetInnerHTML={{ __html: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-2TE2C426NG');` }} />
        <script async src="https://www.googletagmanager.com/gtag/js?id=AW-17591848911"></script>
        <script dangerouslySetInnerHTML={{ __html: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'AW-17591848911');` }} />

        {/* Structured Data (JSON-LD) */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema, null, 2) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema, null, 2) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema, null, 2) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(septicCleaningSchema, null, 2) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(waterSumpSchema, null, 2) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(poolCleaningSchema, null, 2) }} />
      </Head>

      <main>
        <App />
      </main>
    </>
  );
}
