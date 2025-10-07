import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { t } = useTranslation();
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  
  const closeMenu = () => {
    setIsMenuOpen(false);
  };
  
  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white ${
        isScrolled ? 'shadow-md py-2' : 'py-3'
      }`}
    >
      <div className="container flex items-center justify-between">
        <Link to="/" className="flex items-center -my-2">
          <img
            src="/logo_freitag_soution.png"
            alt="Freitag Solution Logo"
            className="h-16 sm:h-20 w-auto mr-3"
            loading="eager"
          />
          <h1 className="text-xl font-heading font-bold">
            <span className="text-accent">Freitag</span> Solution
          </h1>
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link 
            to="/" 
            className={`font-medium hover:text-accent transition-colors ${
              location.pathname === '/' ? 'text-accent' : 'text-primary'
            }`}
          >
            {t('nav.home')}
          </Link>
          <Link 
            to="/kontakt" 
            className={`font-medium hover:text-accent transition-colors ${
              location.pathname === '/kontakt' ? 'text-accent' : 'text-primary'
            }`}
          >
            {t('nav.contact')}
          </Link>
          <Link to="/termin" className="btn-primary">
            {t('nav.appointment')}
          </Link>
        </nav>
        
        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center space-x-4">
          <button 
            className="text-primary focus:outline-none"
            onClick={toggleMenu}
            aria-label={isMenuOpen ? 'Menü schließen' : 'Menü öffnen'}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      
      {/* Mobile Navigation */}
      <div 
        className={`md:hidden fixed inset-0 bg-white z-40 transition-transform duration-300 transform ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        } pt-20`}
      >
        <nav className="container flex flex-col">
          <Link 
            to="/" 
            className={`py-4 px-4 text-lg font-medium border-b border-gray-100 ${
              location.pathname === '/' ? 'text-accent' : 'text-primary'
            } hover:bg-accent/5 transition-colors`}
            onClick={closeMenu}
          >
            {t('nav.home')}
          </Link>
          <Link 
            to="/kontakt" 
            className={`py-4 px-4 text-lg font-medium border-b border-gray-100 ${
              location.pathname === '/kontakt' ? 'text-accent' : 'text-primary'
            } hover:bg-accent/5 transition-colors`}
            onClick={closeMenu}
          >
            {t('nav.contact')}
          </Link>
          <Link 
            to="/termin" 
            className={`py-4 px-4 text-lg font-medium border-b border-gray-100 ${
              location.pathname === '/termin' ? 'text-accent' : 'text-primary'
            } hover:bg-accent/5 transition-colors`}
            onClick={closeMenu}
          >
            {t('nav.appointment')}
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;