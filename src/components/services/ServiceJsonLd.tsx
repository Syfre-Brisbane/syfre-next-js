interface ServiceJsonLdProps {
  serviceName: string;
  serviceDescription: string;
  serviceType: string;
  alternateNames?: string[];
  monthlyMinPrice?: { amount: number; currency: string; taxIncluded: boolean };
  slug: string;
  url: string;
}

export default function ServiceJsonLd({ serviceName, serviceDescription, serviceType, alternateNames, monthlyMinPrice, slug, url }: ServiceJsonLdProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: serviceName,
        ...(alternateNames?.length ? { alternateName: alternateNames } : {}),
        description: serviceDescription,
        serviceType: serviceType,
        url: url,
        provider: { '@id': 'https://syfre.ai/#organization' },
        areaServed: [
          { '@type': 'City', name: 'Brisbane' },
          { '@type': 'State', name: 'Queensland' },
          { '@type': 'Country', name: 'Australia' },
        ],
        mainEntityOfPage: { '@id': `${url}#webpage` },
        // A starting ("from") price per month, so it is a minPrice on a
        // UnitPriceSpecification, not a fixed Offer price.
        ...(monthlyMinPrice
          ? {
              offers: {
                '@type': 'Offer',
                url: url,
                priceSpecification: {
                  '@type': 'UnitPriceSpecification',
                  minPrice: monthlyMinPrice.amount,
                  priceCurrency: monthlyMinPrice.currency,
                  valueAddedTaxIncluded: monthlyMinPrice.taxIncluded,
                  unitCode: 'MON',
                  unitText: 'month',
                },
              },
            }
          : {}),
      },
      {
        // Extends the sitewide #organization entity declared in the root
        // layout; same @id so the nodes merge rather than duplicating.
        // Typed as plain Organization: a LocalBusiness subtype here would need
        // its own address to pass Google's rich results validation. The full
        // business node, with address, lives in the root layout.
        '@type': 'Organization',
        '@id': 'https://syfre.ai/#organization',
        name: 'Syfre AI Solutions',
        url: 'https://syfre.ai',
        founder: {
          '@type': 'Person',
          name: 'Steve Macfarlane',
          jobTitle: 'Founder & AI Consultant',
          url: 'https://syfre.ai',
          sameAs: [
            'https://www.linkedin.com/in/stevemacfarlaneaibrisbane',
          ],
        },
      },
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url: url,
        isPartOf: { '@id': 'https://syfre.ai/#website' },
        mainEntity: { '@id': `${url}#service` },
        author: {
          '@type': 'Person',
          name: 'Steve Macfarlane',
          jobTitle: 'Founder & AI Consultant',
          url: 'https://syfre.ai',
          sameAs: [
            'https://www.linkedin.com/in/stevemacfarlaneaibrisbane',
          ],
          worksFor: { '@id': 'https://syfre.ai/#organization' },
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://syfre.ai',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Services',
            item: 'https://syfre.ai/services',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: serviceName,
            item: `https://syfre.ai/services/${slug}`,
          },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
