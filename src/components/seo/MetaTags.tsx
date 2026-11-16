// ============================================================
// AXOM TECH — SEO & STRUCTURED DATA (JSON-LD)
// Dynamic meta tags, OpenGraph, Twitter Cards, and Schema.org
// Organization & SoftwareApplication graphs.
// ============================================================

import React, { useEffect } from 'react';

export interface MetaTagsProps {
  title?: string;
  description?: string;
}

export const MetaTags: React.FC<MetaTagsProps> = ({
  title = 'AxomTech | Assam Tech, Purposefully Built',
  description = 'AxomTech builds modular Education CRM/ERP platforms and custom digital engineering solutions for schools, colleges, and organizations in Assam and across India.',
}) => {
  useEffect(() => {
    document.title = title;

    const metaTags: Record<string, string> = {
      description,
      'og:title': title,
      'og:description': description,
      'og:type': 'website',
      'og:url': 'https://axomtech.co.in/',
      'og:image': 'https://axomtech.co.in/assets/logo-social.svg',
      'twitter:card': 'summary_large_image',
      'twitter:title': title,
      'twitter:description': description,
      'twitter:image': 'https://axomtech.co.in/assets/logo-social.svg',
    };

    Object.entries(metaTags).forEach(([name, content]) => {
      let element = document.querySelector(`meta[name="${name}"], meta[property="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        if (name.startsWith('og:')) {
          element.setAttribute('property', name);
        } else {
          element.setAttribute('name', name);
        }
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    });

    // Add JSON-LD Structured Data
    const structuredData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': 'https://axomtech.co.in/#organization',
          name: 'AxomTech',
          url: 'https://axomtech.co.in',
          logo: 'https://axomtech.co.in/assets/logo-mark.svg',
          description: 'A modern technology company building Education CRM/ERP and custom digital solutions.',
          address: {
            '@type': 'PostalAddress',
            addressRegion: 'Assam',
            addressCountry: 'India',
          },
          contactPoint: {
            '@type': 'ContactPoint',
            email: 'contact@axomtech.co.in',
            contactType: 'customer service',
          },
        },
        {
          '@type': 'SoftwareApplication',
          name: 'Axom Tech Education Management Platform',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web, iOS, Android',
          description: 'Modular Education CRM & ERP for schools, colleges, and educational institutions.',
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'INR',
            description: 'Customized modular institutional pricing upon demo request.',
          },
        },
      ],
    };

    let scriptElement = document.querySelector('#schema-jsonld') as HTMLScriptElement | null;
    if (!scriptElement) {
      scriptElement = document.createElement('script');
      scriptElement.id = 'schema-jsonld';
      scriptElement.type = 'application/ld+json';
      document.head.appendChild(scriptElement);
    }
    scriptElement.textContent = JSON.stringify(structuredData);
  }, [title, description]);

  return null;
};
