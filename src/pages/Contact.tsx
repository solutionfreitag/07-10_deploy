import React from 'react';
import Layout from '../components/layout/Layout';
import ContactForm from '../components/ui/ContactForm';
import { useTranslation } from 'react-i18next';
import SEOHelmet from '../components/seo/SEOHelmet';
import BreadcrumbSchema from '../components/seo/BreadcrumbSchema';
import { SEO_METADATA } from '../config/seo-metadata';
import { BUSINESS_INFO } from '../config/business-info';

const Contact: React.FC = () => {
  const { t } = useTranslation();

  const breadcrumbs = [
    { name: 'Home', url: BUSINESS_INFO.url },
    { name: 'Kontakt', url: `${BUSINESS_INFO.url}/kontakt` }
  ];
  
  return (
    <Layout>
      <SEOHelmet
        title={SEO_METADATA.contact.title}
        description={SEO_METADATA.contact.description}
        keywords={SEO_METADATA.contact.keywords}
        canonical={`${BUSINESS_INFO.url}/kontakt`}
      />
      <BreadcrumbSchema items={breadcrumbs} />
      <section className="section bg-background pt-24 md:pt-32">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12 animate-fade-in">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{t('contact.title')}</h1>
              <p className="text-xl text-secondary">
                {t('contact.subtitle')}
              </p>
            </div>
            
            <div className="animate-slide-up">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;