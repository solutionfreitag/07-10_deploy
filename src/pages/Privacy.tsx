import React from 'react';
import Layout from '../components/layout/Layout';
import { useTranslation } from 'react-i18next';
import SEOHelmet from '../components/seo/SEOHelmet';
import { SEO_METADATA } from '../config/seo-metadata';
import { BUSINESS_INFO } from '../config/business-info';

const Privacy: React.FC = () => {
  const { t } = useTranslation();
  
  return (
    <Layout>
      <SEOHelmet
        title={SEO_METADATA.privacy.title}
        description={SEO_METADATA.privacy.description}
        keywords={SEO_METADATA.privacy.keywords}
        canonical={`${BUSINESS_INFO.url}/datenschutz`}
      />
      <section className="section bg-background pt-24 md:pt-32">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12 animate-fade-in">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Datenschutzerklärung</h1>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6 md:p-8 animate-slide-up">
              <div className="prose max-w-none">
                <h2>Datenschutzerklärung – Freitag Solution</h2>

                <h3>Verantwortliche Stelle</h3>
                <p>
                  <strong>Freitag Solution</strong> (Einzelunternehmen)<br />
                  Inhaber: Leon Freitag<br />
                  Adresse: Sonnenstrasse, 8280 Kreuzlingen, Schweiz<br />
                  E-Mail: fynn@freitag-solution.ch<br />
                  Telefon: +41 78 448 58 53<br />
                  Geschäftssitz: Kreuzlingen<br />
                  Verantwortlich für den Inhalt: Leon Freitag
                </p>

                <h3>Erhobene Daten</h3>
                <p>
                  Wir verarbeiten personenbezogene Daten, die Sie uns über diese Website mitteilen:
                </p>
                <ul>
                  <li><strong>Kontaktformular:</strong> Name, E-Mail-Adresse, Firma, Website, Telefonnummer (optional), Nachricht</li>
                  <li><strong>Discovery Call (Cal.com):</strong> Name, E-Mail-Adresse, Terminangaben</li>
                </ul>

                <h3>Zweck der Verarbeitung</h3>
                <p>
                  Ihre Daten werden ausschliesslich verwendet, um Anfragen zu beantworten, Termine zu vereinbaren und die Kommunikation mit Ihnen zu ermöglichen.
                </p>

                <h3>Weitergabe an Dritte</h3>
                <p>
                  Für bestimmte Funktionen setzen wir externe Dienstleister ein:
                </p>
                <ul>
                  <li>
                    <strong>Cal.com</strong> für Terminbuchungen. Dabei kann es zu einer Datenübermittlung ins Ausland (USA/EU) kommen.<br />
                    Datenschutzerklärung: <a href="https://cal.com/privacy" target="_blank" rel="noopener noreferrer">https://cal.com/privacy</a>
                  </li>
                  <li>
                    <strong>Make.com</strong> für die technische Weiterleitung von Kontaktformular-Eingaben.<br />
                    Datenschutzerklärung: <a href="https://www.make.com/en/privacy-and-gdpr" target="_blank" rel="noopener noreferrer">https://www.make.com/en/privacy-and-gdpr</a>
                  </li>
                </ul>
                <p>
                  Ihre Daten werden zudem per E-Mail an uns übermittelt.
                </p>

                <h3>Rechte der betroffenen Personen</h3>
                <p>
                  Sie haben nach Schweizer Datenschutzgesetz das Recht auf Auskunft, Berichtigung und Löschung Ihrer Daten.
                  Wenden Sie sich dazu bitte an die oben angegebenen Kontaktdaten.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Privacy;