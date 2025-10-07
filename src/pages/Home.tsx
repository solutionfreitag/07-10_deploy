import React from 'react';
import Layout from '../components/layout/Layout';
import Hero from '../components/sections/Hero';
import PainPoints from '../components/sections/PainPoints';
import Services from '../components/sections/Services';
import Process from '../components/sections/Process';
import WhyUs from '../components/sections/WhyUs';
import CTA from '../components/sections/CTA';
import SEOHelmet from '../components/seo/SEOHelmet';
import BreadcrumbSchema from '../components/seo/BreadcrumbSchema';
import { SEO_METADATA } from '../config/seo-metadata';
import { BUSINESS_INFO } from '../config/business-info';

const Home: React.FC = () => {
  const breadcrumbs = [
    { name: 'Home', url: BUSINESS_INFO.url }
  ];

  return (
    <Layout>
      <SEOHelmet
        title={SEO_METADATA.home.title}
        description={SEO_METADATA.home.description}
        keywords={SEO_METADATA.home.keywords}
        canonical={BUSINESS_INFO.url}
      />
      <BreadcrumbSchema items={breadcrumbs} />
      <Hero />
      <PainPoints />
      <Services />
      <Process />
      <WhyUs />
      <CTA />
    </Layout>
  );
};

export default Home;