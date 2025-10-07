import React, { useState } from 'react';
import { MessageSquare, Users, Calendar, ShoppingCart, Phone, Cog } from 'lucide-react';
import Button from '../ui/Button';
import Modal from '../ui/Modal';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

interface Service {
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon: React.ElementType;
}

const Services: React.FC = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const { t } = useTranslation();
  
  const services: Service[] = [
    {
      title: t('services.backendAutomation.title'),
      shortDescription: t('services.backendAutomation.shortDescription'),
      fullDescription: t('services.backendAutomation.fullDescription'),
      icon: Cog,
    },
    {
      title: t('services.customerService.title'),
      shortDescription: t('services.customerService.shortDescription'),
      fullDescription: t('services.customerService.fullDescription'),
      icon: MessageSquare,
    },
    {
      title: t('services.leadGeneration.title'),
      shortDescription: t('services.leadGeneration.shortDescription'),
      fullDescription: t('services.leadGeneration.fullDescription'),
      icon: Users,
    },
    {
      title: t('services.appointments.title'),
      shortDescription: t('services.appointments.shortDescription'),
      fullDescription: t('services.appointments.fullDescription'),
      icon: Calendar,
    },
    {
      title: t('services.products.title'),
      shortDescription: t('services.products.shortDescription'),
      fullDescription: t('services.products.fullDescription'),
      icon: ShoppingCart,
    },
    {
      title: t('services.phone.title'),
      shortDescription: t('services.phone.shortDescription'),
      fullDescription: t('services.phone.fullDescription'),
      icon: Phone,
    },
  ];

  const cardVariants = {
    hidden: { 
      opacity: 0,
      y: 20
    },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1]
      }
    })
  };
  
  return (
    <section id="leistungen" className="section bg-gradient-to-b from-white to-accent/5">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">{t('services.title')}</h2>
          <p className="text-xl text-secondary max-w-3xl mx-auto">
            {t('services.subtitle')}
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-10%" }}
              onClick={() => setSelectedService(service)}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group border-2 border-transparent hover:border-accent/20"
            >
              <motion.div 
                className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-all duration-300"
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <service.icon className="text-accent" size={28} />
              </motion.div>
              
              <h3 className="text-2xl font-bold mb-4 group-hover:text-accent transition-colors duration-300">
                {service.title}
              </h3>
              
              <p className="text-secondary text-lg mb-6">{service.shortDescription}</p>
              
              <span className="text-accent font-medium inline-flex items-center group-hover:underline">
                {t('services.learnMore')}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 text-center"
        >
          <h3 className="text-2xl font-bold mb-6">{t('services.notFound')}</h3>
          <p className="text-secondary text-lg mb-8 max-w-2xl mx-auto">
            {t('services.customSolution')}
            {' '}
            {t('services.letsFindStrategy')}
          </p>
          <Button 
            to="/kontakt" 
            variant="primary"
            className="text-lg px-8 py-4 hover:scale-105 transition-transform duration-300"
          >
            {t('services.cta')}
          </Button>
        </motion.div>

        {selectedService && (
          <Modal
            isOpen={true}
            onClose={() => setSelectedService(null)}
            title={selectedService.title}
            description={selectedService.fullDescription}
          />
        )}
      </div>
    </section>
  );
};

export default Services;