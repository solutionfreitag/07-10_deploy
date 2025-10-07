import React, { useState } from 'react';
import Button from './Button';
import { useTranslation } from 'react-i18next';

interface FormData {
  name: string;
  email: string;
  company: string;
  website: string;
  phone: string;
  message: string;
  submissionDate: string;
  submissionTime: string;
  privacyAccepted: boolean;
}

interface FormErrors {
  name?: string;
  email?: string;
  company?: string;
  website?: string;
  phone?: string;
  message?: string;
  privacyAccepted?: string;
}

const ContactForm: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    company: '',
    website: '',
    phone: '',
    message: '',
    submissionDate: '',
    submissionTime: '',
    privacyAccepted: false,
  });
  
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  
  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = t('contact.form.name') + ' is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = t('contact.form.email') + ' is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }

    if (!formData.company.trim()) {
      newErrors.company = t('contact.form.company') + ' is required';
    }
    
    if (!formData.website.trim()) {
      newErrors.website = t('contact.form.website') + ' is required';
    } else {
      // Remove http:// or https:// if present
      const websiteWithoutProtocol = formData.website.replace(/^https?:\/\//, '');
      // Basic domain validation
      if (!/^[\w-]+(\.[\w-]+)+$/.test(websiteWithoutProtocol)) {
        newErrors.website = 'Invalid website domain';
      }
    }

    if (formData.phone.trim() && !/^[+\d\s-()]{6,}$/.test(formData.phone)) {
      newErrors.phone = 'Invalid phone number';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = t('contact.form.message') + ' is required';
    }

    if (!formData.privacyAccepted) {
      newErrors.privacyAccepted = 'Bitte akzeptieren Sie die Datenschutzerklärung';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    setSubmitError(null);
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate()) return;
    
    setIsSubmitting(true);
    setSubmitError(null);
    
    try {
      const now = new Date();
      const day = String(now.getDate()).padStart(2, '0');
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const year = now.getFullYear();
      
      const submissionData = {
        ...formData,
        submissionDate: `${day}-${month}-${year}`,
        submissionTime: now.toTimeString().split(' ')[0],
      };

      const response = await fetch('https://hook.eu2.make.com/n42pzu69l93oqv5oapvedn3q3q88croa', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(submissionData),
      });

      if (!response.ok) {
        throw new Error('Failed to submit form. Please try again.');
      }

      setSubmitSuccess(true);
      setFormData({
        name: '',
        email: '',
        company: '',
        website: '',
        phone: '',
        message: '',
        submissionDate: '',
        submissionTime: '',
        privacyAccepted: false,
      });
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitError(error instanceof Error ? error.message : 'An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getPlaceholder = (field: string) => {
    const placeholders = {
      name: 'Max Muster',
      email: 'max.muster@firma.ch',
      company: 'Musterfirma AG',
      website: 'example.ch',
      phone: '+41 79 123 45 67',
      message: 'z.B.: Wir suchen eine Lösung für die Automatisierung unseres Kundenservice. Aktuell bearbeiten wir täglich ca. 100 Anfragen manuell und möchten diesen Prozess effizienter gestalten...'
    };

    return placeholders[field];
  };
  
  return (
    <div className="bg-white rounded-lg shadow-md p-6 md:p-8">
      {submitSuccess ? (
        <div className="text-center py-8 animate-fade-in">
          <h3 className="text-2xl font-bold text-accent mb-4">{t('contact.form.success')}</h3>
          <p className="mb-6">{t('contact.form.successSubtitle')}</p>
          <Button 
            variant="secondary" 
            onClick={() => setSubmitSuccess(false)}
          >
            {t('contact.form.newForm')}
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {submitError && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md">
              {submitError}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-1">
                {t('contact.form.name')} <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder={getPlaceholder('name')}
                className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-accent focus:outline-none ${
                  errors.name ? 'border-red-500' : 'border-border'
                }`}
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-500">{errors.name}</p>
              )}
            </div>
            
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-1">
                {t('contact.form.email')} <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder={getPlaceholder('email')}
                className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-accent focus:outline-none ${
                  errors.email ? 'border-red-500' : 'border-border'
                }`}
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-500">{errors.email}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="company" className="block text-sm font-medium mb-1">
                {t('contact.form.company')} <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder={getPlaceholder('company')}
                className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-accent focus:outline-none ${
                  errors.company ? 'border-red-500' : 'border-border'
                }`}
              />
              {errors.company && (
                <p className="mt-1 text-sm text-red-500">{errors.company}</p>
              )}
            </div>

            <div>
              <label htmlFor="website" className="block text-sm font-medium mb-1">
                {t('contact.form.website')} <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="website"
                name="website"
                value={formData.website}
                onChange={handleChange}
                placeholder={getPlaceholder('website')}
                className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-accent focus:outline-none ${
                  errors.website ? 'border-red-500' : 'border-border'
                }`}
              />
              {errors.website && (
                <p className="mt-1 text-sm text-red-500">{errors.website}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium mb-1">
              {t('contact.form.phone')}
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder={getPlaceholder('phone')}
              className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-accent focus:outline-none ${
                errors.phone ? 'border-red-500' : 'border-border'
              }`}
            />
            {errors.phone && (
              <p className="mt-1 text-sm text-red-500">{errors.phone}</p>
            )}
          </div>
          
          <div>
            <label htmlFor="message" className="block text-sm font-medium mb-1">
              {t('contact.form.message')} <span className="text-red-500">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={formData.message}
              onChange={handleChange}
              placeholder={getPlaceholder('message')}
              className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-accent focus:outline-none resize-none ${
                errors.message ? 'border-red-500' : 'border-border'
              }`}
            />
            {errors.message && (
              <p className="mt-1 text-sm text-red-500">{errors.message}</p>
            )}
          </div>

          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              id="privacyAccepted"
              name="privacyAccepted"
              checked={formData.privacyAccepted}
              onChange={handleChange}
              className="mt-1 w-4 h-4 text-accent border-border rounded focus:ring-2 focus:ring-accent"
            />
            <label htmlFor="privacyAccepted" className="text-sm text-secondary">
              Ich habe die <a href="/datenschutz" target="_blank" className="text-accent hover:underline">Datenschutzerklärung</a> zur Kenntnis genommen und bin damit einverstanden, dass die von mir angegebenen Daten elektronisch erhoben und gespeichert werden. <span className="text-red-500">*</span>
            </label>
          </div>
          {errors.privacyAccepted && (
            <p className="text-sm text-red-500 -mt-2">{errors.privacyAccepted}</p>
          )}

          <div className="pt-2">
            <Button
              type="submit"
              variant="primary"
              className="w-full py-3"
              disabled={isSubmitting}
            >
              {isSubmitting ? t('contact.form.sending') : t('contact.form.submit')}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
};

export default ContactForm;