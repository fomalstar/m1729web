import React from 'react';
import { ChevronDown, Play } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useVideoPopup } from '../contexts/VideoPopupContext';

const Hero = () => {
  const { t } = useLanguage();
  const { openPopup } = useVideoPopup();

  const scrollToProduct = () => {
    const productSection = document.getElementById('product');
    if (productSection) {
      productSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-32 h-32 border border-gray-400 rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-32 w-24 h-24 border border-gray-500 rounded-full animate-bounce" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-32 left-1/4 w-16 h-16 border border-gray-400 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-20 right-20 w-20 h-20 border border-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.5s' }}></div>
        
        {/* Floating geometric shapes */}
        <div className="absolute top-1/4 left-1/3 w-2 h-2 bg-gray-400 rotate-45 animate-ping" style={{ animationDelay: '3s' }}></div>
        <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-gray-500 animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        <div className="absolute top-1/2 left-1/6 w-3 h-3 border border-gray-400 rotate-45 animate-spin" style={{ animationDuration: '20s' }}></div>
      </div>

      <div className="container mx-auto px-6 text-center relative z-10 pt-20">
        <div className="animate-fade-in-up">
          <div className="mb-4">
            <span className="inline-block w-12 h-px bg-gradient-to-r from-transparent via-gray-400 to-gray-400 mr-4 animate-expand"></span>
            <span className="text-xs text-gray-500 uppercase tracking-[0.3em]">{t('hero.subtitle')}</span>
            <span className="inline-block w-12 h-px bg-gradient-to-l from-transparent via-gray-400 to-gray-400 ml-4 animate-expand"></span>
          </div>
          <h1 className="text-7xl md:text-9xl font-thin text-gray-800 mb-8 tracking-[0.2em] leading-none hover:text-gray-900 transition-colors duration-500">
            {t('hero.title')}
          </h1>
          <div className="w-32 h-px bg-gradient-to-r from-transparent via-gray-400 to-transparent mx-auto mb-10 animate-expand"></div>
          <h2 className="text-3xl md:text-4xl font-light text-gray-700 mb-6 tracking-[0.1em] animate-shimmer">
            {t('hero.product')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-16 leading-relaxed font-light">
            {t('hero.description')}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button onClick={scrollToProduct} className="group relative overflow-hidden bg-gray-900 text-white px-16 py-5 text-sm tracking-[0.2em] uppercase transition-all duration-700 hover:bg-gray-800 hover:scale-105 hover:shadow-2xl">
              <span className="relative z-10">{t('hero.discover')}</span>
              <div className="absolute inset-0 bg-gradient-to-r from-gray-800 to-gray-700 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            </button>
            <button onClick={openPopup} className="group flex items-center space-x-3 text-gray-700 hover:text-gray-900 transition-all duration-300 hover:scale-105">
              <div className="w-12 h-12 border border-gray-400 rounded-full flex items-center justify-center group-hover:border-gray-600 group-hover:bg-gray-50 transition-all duration-300">
                <Play className="w-4 h-4 ml-1" />
              </div>
              <span className="text-sm tracking-wide">{t('hero.watch')}</span>
            </button>
          </div>
        </div>
        </div>

      <div onClick={scrollToProduct} className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer hover:text-gray-600 transition-colors duration-300">
        <ChevronDown className="w-6 h-6 text-gray-400" />
      </div>
    </section>
  );
};

export default Hero;