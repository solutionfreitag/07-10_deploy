import React from 'react';
import Button from '../ui/Button';
import { useTranslation } from 'react-i18next';

const CTA: React.FC = () => {
  const { t } = useTranslation();
  
  return (
    <section className="section bg-gray-50">
      <div className="container">
        <div className="bg-white rounded-2xl px-8 py-12 md:py-16 text-center max-w-4xl mx-auto animate-fade-in shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {t('cta.title')}
          </h2>
          
          <p className="text-lg text-secondary mb-8 max-w-2xl mx-auto">
            {t('cta.subtitle')}
          </p>
          
          <Button 
            to="/termin" 
            variant="primary"
            className="text-lg px-8 py-4"
          >
            {t('cta.button')}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTA;