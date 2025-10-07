import React from 'react';
import Layout from '../components/layout/Layout';
import { useTranslation } from 'react-i18next';
import SEOHelmet from '../components/seo/SEOHelmet';
import { SEO_METADATA } from '../config/seo-metadata';
import { BUSINESS_INFO } from '../config/business-info';

const Imprint: React.FC = () => {
  const { t } = useTranslation();
  
  return (
    <Layout>
      <SEOHelmet
        title={SEO_METADATA.imprint.title}
        description={SEO_METADATA.imprint.description}
        keywords={SEO_METADATA.imprint.keywords}
        canonical={`${BUSINESS_INFO.url}/impressum`}
      />
      <section className="section bg-background pt-24 md:pt-32">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12 animate-fade-in">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Impressum</h1>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6 md:p-8 animate-slide-up">
              <div className="prose max-w-none">
                <h2>Impressum</h2>

                <h3>Angaben gemäss Art. 3 Abs. 3 UWG</h3>
                <p>
                  <strong>Freitag Solution</strong> (Einzelunternehmen)<br />
                  Inhaber: Leon Freitag
                </p>

                <h3>Adresse</h3>
                <p>
                  Sonnenstrasse<br />
                  8280 Kreuzlingen<br />
                  Schweiz
                </p>

                <h3>Kontakt</h3>
                <p>
                  <strong>E-Mail:</strong> fynn@freitag-solution.ch<br />
                  <strong>Telefon:</strong> +41 78 448 58 53
                </p>

                <h3>Geschäftssitz</h3>
                <p>
                  Kreuzlingen
                </p>

                <h3>Verantwortlich für den Inhalt</h3>
                <p>
                  Leon Freitag
                </p>

                <h3>Haftungsausschluss</h3>
                <p>
                  Der Autor übernimmt keinerlei Gewähr hinsichtlich der inhaltlichen Richtigkeit, Genauigkeit, Aktualität, Zuverlässigkeit und Vollständigkeit der Informationen.
                </p>

                <p>
                  Haftungsansprüche gegen den Autor wegen Schäden materieller oder immaterieller Art, welche aus dem Zugriff oder der Nutzung bzw. Nichtnutzung der veröffentlichten Informationen, durch Missbrauch der Verbindung oder durch technische Störungen entstanden sind, werden ausgeschlossen.
                </p>

                <p>
                  Alle Angebote sind unverbindlich. Der Autor behält es sich ausdrücklich vor, Teile der Seiten oder das gesamte Angebot ohne gesonderte Ankündigung zu verändern, zu ergänzen, zu löschen oder die Veröffentlichung zeitweise oder endgültig einzustellen.
                </p>

                <h3>Haftung für Links</h3>
                <p>
                  Verweise und Links auf Webseiten Dritter liegen ausserhalb unseres Verantwortungsbereichs. Es wird jegliche Verantwortung für solche Webseiten abgelehnt. Der Zugriff und die Nutzung solcher Webseiten erfolgen auf eigene Gefahr des Nutzers oder der Nutzerin.
                </p>

                <h3>Urheberrechte</h3>
                <p>
                  Die Urheber- und alle anderen Rechte an Inhalten, Bildern, Fotos oder anderen Dateien auf der Website gehören ausschliesslich der Firma Freitag Solution oder den speziell genannten Rechtsinhabern. Für die Reproduktion jeglicher Elemente ist die schriftliche Zustimmung der Urheberrechtsträger im Voraus einzuholen.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Imprint;