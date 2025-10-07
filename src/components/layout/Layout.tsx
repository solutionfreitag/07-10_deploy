import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import Header from './Header';
import LocalBusinessSchema from '../seo/LocalBusinessSchema';
import { BUSINESS_INFO } from '../../config/business-info';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  const services = [
    'KI-Kundenservice-Automatisierung',
    'Lead-Generierung',
    'Termin-Vereinbarung',
    'Produktempfehlungen',
    'KI-Telefonagent',
    'Backend-Automatisierung'
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <LocalBusinessSchema services={services} />
      <Header />
      <main className="flex-grow pt-20 bg-background">
        {children}
      </main>
      <footer className="bg-slate-900 border-t border-slate-800">
        <div className="container py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="md:col-span-2">
              <h3 className="text-xl font-heading font-bold text-white mb-4">
                Freitag Solution
              </h3>
              <p className="text-slate-400 mb-6 max-w-md">
                {t('footer.description')}
              </p>
              <div className="space-y-2">
                <div className="flex items-center text-slate-400">
                  <Mail className="w-4 h-4 mr-2" />
                  <a
                    href={`mailto:${BUSINESS_INFO.contact.email}`}
                    className="hover:text-accent transition-colors"
                    itemProp="email"
                  >
                    {BUSINESS_INFO.contact.email}
                  </a>
                </div>
                <div className="flex items-center text-slate-400">
                  <Phone className="w-4 h-4 mr-2" />
                  <a
                    href={`tel:${BUSINESS_INFO.contact.phone}`}
                    className="hover:text-accent transition-colors"
                    itemProp="telephone"
                  >
                    {BUSINESS_INFO.contact.phoneDisplay}
                  </a>
                </div>
                <div className="flex items-start text-slate-400" itemProp="address" itemScope itemType="https://schema.org/PostalAddress">
                  <MapPin className="w-4 h-4 mr-2 mt-1 flex-shrink-0" />
                  <div>
                    <p itemProp="name">{BUSINESS_INFO.name} (Einzelunternehmen)</p>
                    <p itemProp="streetAddress">{BUSINESS_INFO.address.streetAddress}</p>
                    <p>
                      <span itemProp="postalCode">{BUSINESS_INFO.address.postalCode}</span>{' '}
                      <span itemProp="addressLocality">{BUSINESS_INFO.address.addressLocality}</span>,{' '}
                      <span itemProp="addressCountry">Schweiz</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold mb-4 text-white">{t('footer.quickLinks')}</h4>
              <ul className="space-y-2">
                <li>
                  <Link to="/" className="text-slate-400 hover:text-accent transition-colors">
                    {t('nav.home')}
                  </Link>
                </li>
                <li>
                  <Link to="/kontakt" className="text-slate-400 hover:text-accent transition-colors">
                    {t('nav.contact')}
                  </Link>
                </li>
                <li>
                  <Link to="/termin" className="text-slate-400 hover:text-accent transition-colors">
                    {t('nav.appointment')}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h4 className="font-bold mb-4 text-white">{t('footer.legal')}</h4>
              <ul className="space-y-2">
                <li>
                  <Link to="/impressum" className="text-slate-400 hover:text-accent transition-colors">
                    {t('footer.imprint')}
                  </Link>
                </li>
                <li>
                  <Link to="/datenschutz" className="text-slate-400 hover:text-accent transition-colors">
                    {t('footer.privacy')}
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-slate-800 mt-8 pt-8">
            <div className="text-center">
              <p className="text-slate-500 text-sm">
                {t('footer.copyright', { year: currentYear })}
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;