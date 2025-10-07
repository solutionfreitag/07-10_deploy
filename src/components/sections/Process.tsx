import React from 'react';
import { Search, Code, Rocket } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../ui/Button';
import { useTranslation } from 'react-i18next';

interface ProcessStepProps {
  title: string;
  description: string;
  icon: React.ElementType;
  stepNumber: number;
}

const ProcessStep: React.FC<ProcessStepProps> = ({
  title,
  description,
  icon: Icon,
  stepNumber
}) => {
  const { t } = useTranslation();
  
  const cardVariants = {
    hidden: { 
      opacity: 0,
      x: -20
    },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1]
      }
    })
  };

  return (
    <motion.div
      variants={cardVariants}
      custom={stepNumber - 1}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10%" }}
      className="relative"
    >
      <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-all duration-300 group border border-transparent hover:border-accent/20">
        {/* Step Number Badge */}
        <div className="inline-block px-3 py-1 rounded-full bg-accent/5 text-accent text-sm font-medium mb-6">
          {t('process.step')} {stepNumber}
        </div>

        <div className="flex items-start gap-6">
          <div className="bg-accent/5 w-16 h-16 rounded-lg flex items-center justify-center group-hover:bg-accent/10 transition-all duration-300 flex-shrink-0">
            <Icon className="text-accent" size={32} />
          </div>
          
          <div>
            <h3 className="text-2xl font-bold mb-4 group-hover:text-accent transition-colors duration-300">
              {title}
            </h3>
            <p className="text-secondary text-lg">
              {description}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Process: React.FC = () => {
  const { t } = useTranslation();
  
  const steps = [
    {
      title: t('process.steps.analysis.title'),
      description: t('process.steps.analysis.description'),
      icon: Search,
    },
    {
      title: t('process.steps.development.title'),
      description: t('process.steps.development.description'),
      icon: Code,
    },
    {
      title: t('process.steps.launch.title'),
      description: t('process.steps.launch.description'),
      icon: Rocket,
    },
  ];
  
  return (
    <section id="prozess" className="section bg-gray-50">
      <div className="container max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t('process.title')}
          </h2>
          <p className="text-xl text-secondary max-w-3xl mx-auto">
            {t('process.subtitle')}
          </p>
        </motion.div>
        
        <div className="flex flex-col gap-8 mb-16">
          {steps.map((step, index) => (
            <ProcessStep 
              key={index}
              {...step}
              stepNumber={index + 1}
            />
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <Button 
            to="/termin" 
            variant="primary"
            className="text-lg px-8 py-4 hover:scale-105 transition-transform duration-300"
          >
            {t('process.cta')}
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Process;