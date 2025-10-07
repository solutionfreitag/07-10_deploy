import React from 'react';
import { X } from 'lucide-react';
import Button from './Button';
import { useTranslation } from 'react-i18next';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description: string;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, description }) => {
  const { t } = useTranslation();
  
  if (!isOpen) return null;

  const getModalContent = () => {
    const titleLower = title.toLowerCase();
    
    if (titleLower.includes(t('services.customerService.title').toLowerCase())) {
      return {
        description: t('services.customerService.fullDescription'),
        benefits: [
          t('modal.customerService.benefits.response'),
          t('modal.customerService.benefits.team'),
          t('modal.customerService.benefits.support')
        ],
        features: [
          t('modal.customerService.features.chatbot'),
          t('modal.customerService.features.integration'),
          t('modal.customerService.features.handover'),
          t('modal.customerService.features.dashboard')
        ]
      };
    }
    
    if (titleLower.includes(t('services.appointments.title').toLowerCase())) {
      return {
        description: t('services.appointments.fullDescription'),
        benefits: [
          t('modal.appointments.benefits.coordination'),
          t('modal.appointments.benefits.bookings'),
          t('modal.appointments.benefits.planning')
        ],
        features: [
          t('modal.appointments.features.chatbot'),
          t('modal.appointments.features.calendar'),
          t('modal.appointments.features.guidance'),
          t('modal.appointments.features.reminders')
        ]
      };
    }
    
    if (titleLower.includes(t('services.leadGeneration.title').toLowerCase())) {
      return {
        description: t('services.leadGeneration.fullDescription'),
        benefits: [
          t('modal.leadGeneration.benefits.leads'),
          t('modal.leadGeneration.benefits.process'),
          t('modal.leadGeneration.benefits.crm')
        ],
        features: [
          t('modal.leadGeneration.features.chatbot'),
          t('modal.leadGeneration.features.scoring'),
          t('modal.leadGeneration.features.nurturing'),
          t('modal.leadGeneration.features.integration')
        ]
      };
    }
    
    if (titleLower.includes(t('services.products.title').toLowerCase())) {
      return {
        description: t('services.products.fullDescription'),
        benefits: [
          t('modal.products.benefits.cart'),
          t('modal.products.benefits.recommendations'),
          t('modal.products.benefits.experience')
        ],
        features: [
          t('modal.products.features.behavior'),
          t('modal.products.features.selling'),
          t('modal.products.features.bundles'),
          t('modal.products.features.integration')
        ]
      };
    }

    if (titleLower.includes(t('services.phone.title').toLowerCase())) {
      return {
        description: t('services.phone.fullDescription'),
        benefits: [
          t('modal.phone.benefits.availability'),
          t('modal.phone.benefits.waiting'),
          t('modal.phone.benefits.processing')
        ],
        features: [
          t('modal.phone.features.recognition'),
          t('modal.phone.features.orders'),
          t('modal.phone.features.integration'),
          t('modal.phone.features.escalation')
        ]
      };
    }

    if (titleLower.includes(t('services.backendAutomation.title').toLowerCase())) {
      return {
        description: t('services.backendAutomation.fullDescription'),
        benefits: [
          t('modal.backendAutomation.benefits.efficiency'),
          t('modal.backendAutomation.benefits.errors'),
          t('modal.backendAutomation.benefits.costs')
        ],
        features: [
          t('modal.backendAutomation.features.apis'),
          t('modal.backendAutomation.features.workflows'),
          t('modal.backendAutomation.features.processing'),
          t('modal.backendAutomation.features.monitoring')
        ]
      };
    }

    return {
      description,
      benefits: [
        t('modal.default.benefits.processing'),
        t('modal.default.benefits.costs'),
        t('modal.default.benefits.availability')
      ],
      features: [
        t('modal.default.features.automation'),
        t('modal.default.features.integration'),
        t('modal.default.features.dashboard')
      ]
    };
  };

  const content = getModalContent();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-white rounded-lg shadow-xl w-full max-w-2xl animate-fade-in">
        <button
          onClick={onClose}
          className="absolute right-4 top-6 text-gray-500 hover:text-gray-700"
          aria-label={t('modal.close')}
        >
          <X size={24} />
        </button>
        
        <div className="p-6 md:p-8 pt-12">
          <h2 className="text-3xl font-bold mb-6">{title}</h2>
          
          <div className="mb-8">
            <p className="text-secondary text-lg">
              {content.description}
            </p>
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-bold mb-4">{t('modal.benefits')}</h3>
            <ul className="space-y-2">
              {content.benefits.map((benefit, index) => (
                <li key={index} className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-accent rounded-full"></span>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-bold mb-4">{t('modal.features')}</h3>
            <ul className="space-y-2">
              {content.features.map((feature, index) => (
                <li key={index} className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-accent rounded-full"></span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex justify-between gap-4">
            <button
              onClick={onClose}
              className="px-6 py-3 text-primary hover:text-accent transition-colors"
            >
              {t('modal.close')}
            </button>
            <Button 
              to="/termin" 
              variant="primary"
              className="px-6 py-3"
            >
              {t('modal.cta')}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;