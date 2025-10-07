import React from 'react';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const WhyUs: React.FC = () => {
  const { t } = useTranslation();
  
  const reasons = [
    {
      title: t('whyUs.reasons.0.title'),
      description: t('whyUs.reasons.0.description'),
      points: [
        t('whyUs.reasons.0.points.0'),
        t('whyUs.reasons.0.points.1'),
        t('whyUs.reasons.0.points.2')
      ]
    },
    {
      title: t('whyUs.reasons.1.title'),
      description: t('whyUs.reasons.1.description'),
      points: [
        t('whyUs.reasons.1.points.0'),
        t('whyUs.reasons.1.points.1'),
        t('whyUs.reasons.1.points.2')
      ]
    },
    {
      title: t('whyUs.reasons.2.title'),
      description: t('whyUs.reasons.2.description'),
      points: [
        t('whyUs.reasons.2.points.0'),
        t('whyUs.reasons.2.points.1'),
        t('whyUs.reasons.2.points.2')
      ]
    }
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
    <section className="section bg-background">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t('whyUs.title')}
          </h2>
          <p className="text-xl text-secondary max-w-3xl mx-auto">
            {t('whyUs.subtitle')}
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <motion.div 
              key={index}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-10%" }}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 group border-2 border-transparent hover:border-accent/20"
            >
              <h3 className="text-xl font-bold mb-4 text-primary group-hover:text-accent transition-colors duration-300">
                {t(`whyUs.reasons.${index}.title`)}
              </h3>
              
              <p className="text-secondary mb-8 min-h-[6rem]">
                {t(`whyUs.reasons.${index}.description`)}
              </p>
              
              <ul className="space-y-3">
                {reason.points.map((point, pointIndex) => (
                  <motion.li 
                    key={pointIndex}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 + pointIndex * 0.1 }}
                    className="flex items-start"
                  >
                    <motion.div 
                      className="bg-accent/10 rounded-full p-1 mr-3 mt-0.5 group-hover:bg-accent/20 transition-all duration-300"
                      whileHover={{ scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    >
                      <Check className="text-accent w-4 h-4" />
                    </motion.div>
                    <span className="text-primary">{t(`whyUs.reasons.${index}.points.${pointIndex}`)}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;