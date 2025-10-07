import React from 'react';
import { Clock, DollarSign, Users, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

interface PainPoint {
  icon: React.ElementType;
  title: string;
  description: string;
}

const PainPoints: React.FC = () => {
  const { t } = useTranslation();
  
  const painPoints: PainPoint[] = [
    {
      icon: Clock,
      title: t('painPoints.timeWaste.title'),
      description: t('painPoints.timeWaste.description'),
    },
    {
      icon: DollarSign,
      title: t('painPoints.highCosts.title'),
      description: t('painPoints.highCosts.description'),
    },
    {
      icon: Users,
      title: t('painPoints.customerSatisfaction.title'),
      description: t('painPoints.customerSatisfaction.description'),
    },
    {
      icon: AlertTriangle,
      title: t('painPoints.humanErrors.title'),
      description: t('painPoints.humanErrors.description'),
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
    <section className="section bg-red-50/30">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t('painPoints.title')}
          </h2>
          <p className="text-xl text-secondary max-w-3xl mx-auto">
            {t('painPoints.subtitle')}
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {painPoints.map((painPoint, index) => (
            <motion.div 
              key={index}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-10%" }}
              className="text-center group"
            >
              <motion.div 
                className="bg-red-50 w-20 h-20 rounded-full flex items-center justify-center mb-6 mx-auto group-hover:bg-red-100 transition-all duration-300"
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <painPoint.icon className="text-red-500" size={32} />
              </motion.div>
              
              <h3 className="text-xl font-bold mb-4 text-primary">
                {painPoint.title}
              </h3>
              
              <p className="text-secondary">
                {painPoint.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PainPoints;