import React, { useEffect, useRef } from 'react';
import Layout from '../components/layout/Layout';
import { useTranslation } from 'react-i18next';
import SEOHelmet from '../components/seo/SEOHelmet';
import BreadcrumbSchema from '../components/seo/BreadcrumbSchema';
import { SEO_METADATA } from '../config/seo-metadata';
import { BUSINESS_INFO } from '../config/business-info';

// Extend Window interface to include Cal
declare global {
  interface Window {
    Cal?: any;
  }
}

const Appointment: React.FC = () => {
  const { t, i18n } = useTranslation();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInitialized = useRef(false);

  const breadcrumbs = [
    { name: 'Home', url: BUSINESS_INFO.url },
    { name: 'Termin buchen', url: `${BUSINESS_INFO.url}/termin` }
  ];
  
  // Cal.com configuration for German version
  const calConfig = {
    calLink: 'freitag-solution/termin',
    namespace: 'termin',
    containerId: 'my-cal-inline-termin'
  };
  
  useEffect(() => {
    // Clean up previous instances
    if (isInitialized.current) {
      // Remove existing Cal scripts
      const existingScripts = document.querySelectorAll('script[src*="cal.com/embed"], script[src*="embed.js"]');
      existingScripts.forEach(script => script.remove());
      
      // Reset Cal
      if (window.Cal) {
        window.Cal = undefined;
      }
      
      isInitialized.current = false;
    }
    
    const initializeCal = () => {
      if (!containerRef.current || isInitialized.current) return;
      
      // Create the container div with the exact structure Cal.com expects
      containerRef.current.innerHTML = `<div style="width:100%;height:100%;overflow:scroll" id="${calConfig.containerId}"></div>`;
      
      // Create and inject the exact Cal.com script
      const script = document.createElement('script');
      script.type = 'text/javascript';
      script.innerHTML = `
        (function (C, A, L) { 
          let p = function (a, ar) { a.q.push(ar); }; 
          let d = C.document; 
          C.Cal = C.Cal || function () { 
            let cal = C.Cal; 
            let ar = arguments; 
            if (!cal.loaded) { 
              cal.ns = {}; 
              cal.q = cal.q || []; 
              d.head.appendChild(d.createElement("script")).src = A; 
              cal.loaded = true; 
            } 
            if (ar[0] === L) { 
              const api = function () { p(api, arguments); }; 
              const namespace = ar[1]; 
              api.q = api.q || []; 
              if(typeof namespace === "string"){
                cal.ns[namespace] = cal.ns[namespace] || api;
                p(cal.ns[namespace], ar);
                p(cal, ["initNamespace", namespace]);
              } else p(cal, ar); 
              return;
            } 
            p(cal, ar); 
          }; 
        })(window, "https://app.cal.com/embed/embed.js", "init");
        
        Cal("init", "${calConfig.namespace}", {origin:"https://app.cal.com"});
        
        Cal.ns.${calConfig.namespace}("inline", {
          elementOrSelector:"#${calConfig.containerId}",
          config: {"layout":"month_view","theme":"light"},
          calLink: "${calConfig.calLink}",
        });
        
        Cal.ns.${calConfig.namespace}("ui", {"theme":"light","hideEventTypeDetails":false,"layout":"month_view"});
      `;
      
      // Append the script to the document head
      document.head.appendChild(script);
      isInitialized.current = true;
    };
    
    // Initialize after a short delay to ensure DOM is ready
    const timer = setTimeout(initializeCal, 200);
    
    return () => {
      clearTimeout(timer);
    };
  }, [calConfig.namespace, calConfig.calLink, calConfig.containerId]);
  
  // Cleanup on unmount
  useEffect(() => {
    return () => {
      const scripts = document.querySelectorAll('script[src*="cal.com/embed"], script[src*="embed.js"]');
      scripts.forEach(script => script.remove());
      if (window.Cal) {
        window.Cal = undefined;
      }
    };
  }, []);
  
  return (
    <Layout>
      <SEOHelmet
        title={SEO_METADATA.appointment.title}
        description={SEO_METADATA.appointment.description}
        keywords={SEO_METADATA.appointment.keywords}
        canonical={`${BUSINESS_INFO.url}/termin`}
      />
      <BreadcrumbSchema items={breadcrumbs} />
      <section className="section bg-background pt-24 md:pt-32">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12 animate-fade-in">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{t('appointment.title')}</h1>
              <p className="text-xl text-secondary">
                {t('appointment.subtitle')}
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6 md:p-8 animate-slide-up">
              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-4 text-center">{t('appointment.bookingTitle')}</h2>
                <p className="text-secondary text-center mb-8">
                  {t('appointment.bookingDescription')}
                </p>
              </div>
              
              {/* Cal.com inline embed container */}
              <div 
                ref={containerRef}
                style={{ width: '100%', height: '700px' }}
                className="rounded-lg border border-gray-200 bg-gray-50"
              />
              
              <div className="mt-8 p-4 bg-accent/5 rounded-lg">
                <h3 className="font-bold mb-2">{t('appointment.note.title')}</h3>
                <p className="text-sm text-secondary">
                  {t('appointment.note.description')}
                </p>
              </div>

              <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <p className="text-xs text-secondary">
                  Mit der Buchung eines Termins akzeptieren Sie unsere <a href="/datenschutz" target="_blank" className="text-accent hover:underline">Datenschutzerklärung</a> und stimmen zu, dass Ihre angegebenen Daten (Name, E-Mail-Adresse, Terminangaben) zur Terminvereinbarung und Kommunikation elektronisch erhoben und gespeichert werden.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Appointment;