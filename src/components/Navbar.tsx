import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import LanguageSelector from './LanguageSelector';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useLanguage();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav className="bg-white/80 backdrop-blur-xl border-b border-gray-200/50 sticky top-0 z-50 shadow-lg shadow-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <img
                src="/img_0877 copy.png"
                alt="Livoo"
                className="h-16 w-auto transition-transform duration-300 hover:scale-105"
              />
            </div>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-1">
              <button
                onClick={() => scrollToSection('services')}
                className="relative px-4 py-2 text-gray-700 font-medium hover:text-livoo-green transition-all duration-300 group"
              >
                {t.nav.services}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-livoo-green to-emerald-600 group-hover:w-full transition-all duration-300"></span>
              </button>
              <button
                onClick={() => scrollToSection('how-it-works')}
                className="relative px-4 py-2 text-gray-700 font-medium hover:text-livoo-green transition-all duration-300 group"
              >
                {t.nav.howItWorks}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-livoo-green to-emerald-600 group-hover:w-full transition-all duration-300"></span>
              </button>
              <button
                onClick={() => scrollToSection('order-form')}
                className="relative px-4 py-2 text-gray-700 font-medium hover:text-livoo-green transition-all duration-300 group"
              >
                {t.nav.orderOnline}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-livoo-green to-emerald-600 group-hover:w-full transition-all duration-300"></span>
              </button>
              <button
                onClick={() => scrollToSection('partner')}
                className="relative px-4 py-2 text-gray-700 font-medium hover:text-livoo-green transition-all duration-300 group"
              >
                {t.nav.partner}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-livoo-green to-emerald-600 group-hover:w-full transition-all duration-300"></span>
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="relative px-4 py-2 text-gray-700 font-medium hover:text-livoo-green transition-all duration-300 group"
              >
                {t.nav.contact}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-livoo-green to-emerald-600 group-hover:w-full transition-all duration-300"></span>
              </button>
              <div className="ml-2">
                <LanguageSelector />
              </div>
              <a
                href="https://wa.me/243962839777"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-4 group relative inline-flex items-center px-6 py-2.5 bg-gradient-to-r from-livoo-green to-emerald-600 text-white font-semibold rounded-full overflow-hidden shadow-lg shadow-livoo-green/30 transition-all duration-300 hover:shadow-livoo-green/50 hover:scale-105"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                <span className="relative z-10">{t.nav.order}</span>
              </a>
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-700 hover:text-livoo-green p-2 rounded-lg hover:bg-gray-100 transition-all duration-300"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-gray-200/50">
          <div className="px-4 pt-2 pb-3 space-y-1">
            <button
              onClick={() => scrollToSection('services')}
              className="block w-full text-left px-4 py-3 text-gray-700 font-medium hover:bg-gradient-to-r hover:from-livoo-green/10 hover:to-emerald-600/10 hover:text-livoo-green rounded-xl transition-all duration-300"
            >
              {t.nav.services}
            </button>
            <button
              onClick={() => scrollToSection('how-it-works')}
              className="block w-full text-left px-4 py-3 text-gray-700 font-medium hover:bg-gradient-to-r hover:from-livoo-green/10 hover:to-emerald-600/10 hover:text-livoo-green rounded-xl transition-all duration-300"
            >
              {t.nav.howItWorks}
            </button>
            <button
              onClick={() => scrollToSection('order-form')}
              className="block w-full text-left px-4 py-3 text-gray-700 font-medium hover:bg-gradient-to-r hover:from-livoo-green/10 hover:to-emerald-600/10 hover:text-livoo-green rounded-xl transition-all duration-300"
            >
              {t.nav.orderOnline}
            </button>
            <button
              onClick={() => scrollToSection('partner')}
              className="block w-full text-left px-4 py-3 text-gray-700 font-medium hover:bg-gradient-to-r hover:from-livoo-green/10 hover:to-emerald-600/10 hover:text-livoo-green rounded-xl transition-all duration-300"
            >
              {t.nav.partner}
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="block w-full text-left px-4 py-3 text-gray-700 font-medium hover:bg-gradient-to-r hover:from-livoo-green/10 hover:to-emerald-600/10 hover:text-livoo-green rounded-xl transition-all duration-300"
            >
              {t.nav.contact}
            </button>
            <div className="px-4 py-2">
              <LanguageSelector />
            </div>
            <a
              href="https://wa.me/243962839777"
              target="_blank"
              rel="noopener noreferrer"
              className="block mx-4 mt-2 px-4 py-3 bg-gradient-to-r from-livoo-green to-emerald-600 text-white font-semibold rounded-xl text-center shadow-lg"
            >
              {t.nav.order}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
