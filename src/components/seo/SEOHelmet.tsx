import React from 'react';
import { BUSINESS_INFO } from '../../config/business-info';

interface SEOHelmetProps {
  title: string;
  description: string;
  keywords?: string[];
  canonical?: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
}

const SEOHelmet: React.FC<SEOHelmetProps> = ({
  title,
  description,
  keywords = [],
  canonical,
  ogType = 'website',
  ogImage = BUSINESS_INFO.image
}) => {
  const fullTitle = `${title} | ${BUSINESS_INFO.name}`;
  const url = canonical || BUSINESS_INFO.url;

  React.useEffect(() => {
    document.title = fullTitle;

    const updateMetaTag = (name: string, content: string, isProperty = false) => {
      const attribute = isProperty ? 'property' : 'name';
      let element = document.querySelector(`meta[${attribute}="${name}"]`);

      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }

      element.setAttribute('content', content);
    };

    updateMetaTag('description', description);
    if (keywords.length > 0) {
      updateMetaTag('keywords', keywords.join(', '));
    }

    updateMetaTag('og:title', fullTitle, true);
    updateMetaTag('og:description', description, true);
    updateMetaTag('og:type', ogType, true);
    updateMetaTag('og:url', url, true);
    updateMetaTag('og:image', ogImage, true);
    updateMetaTag('og:locale', 'de_CH', true);

    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:title', fullTitle);
    updateMetaTag('twitter:description', description);
    updateMetaTag('twitter:image', ogImage);

    updateMetaTag('geo.region', 'CH-TG');
    updateMetaTag('geo.placename', BUSINESS_INFO.address.addressLocality);
    updateMetaTag('geo.position', `${BUSINESS_INFO.geo.latitude};${BUSINESS_INFO.geo.longitude}`);
    updateMetaTag('ICBM', `${BUSINESS_INFO.geo.latitude}, ${BUSINESS_INFO.geo.longitude}`);

    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = url;
  }, [fullTitle, description, keywords, url, ogType, ogImage]);

  return null;
};

export default SEOHelmet;
