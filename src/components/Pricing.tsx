import React from 'react';
import { Check, Star } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useContactForm } from '../contexts/ContactFormContext';

const Pricing = () => {
  const { t } = useLanguage();
  const { openContactForm } = useContactForm();

  const features = [
    t('pricing.feature1'),
    t('pricing.feature2'),
    t('pricing.feature3'),
    t('pricing.feature4'),
    t('pricing.feature5'),
    t('pricing.feature6')
  ];

  const products = [
    {
      name: t('pricing.product'),
      price: '€9.99',
      priceBgn: '19.48лв',
      size: t('pricing.size'),
    },
    {
      name: t('pricing.product'),
      price: '€29.99',
      priceBgn: '58.48лв',
      size: t('pricing.size2'),
    }
  ];

  return (
    <section id="pricing" className="py-32 bg-gray-900 text-white relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-2 h-2 bg-white rounded-full animate-ping"></div>
        <div className="absolute top-32 right-20 w-1 h-1 bg-white rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 left-1/4 w-1.5 h-1.5 bg-white rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-40 right-1/3 w-1 h-1 bg-white rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        {/* Additional luxury elements */}
        <div className="absolute top-1/2 left-10 w-px h-20 bg-gradient-to-b from-transparent via-white to-transparent opacity-20"></div>
        <div className="absolute top-1/3 right-10 w-px h-32 bg-gradient-to-b from-transparent via-white to-transparent opacity-20"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <div className="mb-6">
            <span className="inline-block w-8 h-px bg-gray-400 mr-3"></span>
            <span className="text-xs text-gray-400 uppercase tracking-[0.3em]">{t('pricing.subtitle')}</span>
            <span className="inline-block w-8 h-px bg-gray-400 ml-3"></span>
          </div>
          <h3 className="text-5xl font-thin mb-8 tracking-wide">
            {t('pricing.title')}
          </h3>
          <div className="w-32 h-px bg-gradient-to-r from-transparent via-gray-400 to-transparent mx-auto mb-10"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-light">
            {t('pricing.description')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {products.map((product, i) => (
            <div key={i} className="bg-white text-gray-800 rounded-3xl p-12 shadow-2xl transform hover:scale-105 transition-all duration-700 border border-gray-100 relative overflow-hidden group">
              <img src="/m1729 product.jpg" alt="M1729 Hand Cream" className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-25 transition-opacity duration-500" />
              <div className="absolute inset-0 bg-gradient-to-br from-gray-50/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-yellow-100/20 to-transparent rounded-full transform translate-x-16 -translate-y-16"></div>
              <div className="relative text-center mb-10">
                <div className="flex items-center justify-center mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current hover:scale-110 transition-transform duration-200" style={{ animationDelay: `${i * 0.1}s` }} />
                  ))}
                </div>
                <h4 className="relative text-3xl font-light mb-4 tracking-wide">{product.name}</h4>
                <div className="relative text-4xl font-thin mb-3 bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">{product.price} / {product.priceBgn}</div>
                <div className="text-gray-500 text-sm tracking-wide">{product.size}</div>
              </div>

              <div className="relative space-y-5 mb-10">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center group/item hover:bg-gray-50 p-2 rounded-lg transition-colors duration-200" style={{ animationDelay: `${index * 0.1}s` }}>
                    <Check className="w-5 h-5 text-green-500 mr-4 flex-shrink-0" />
                    <span className="text-gray-600 font-light group-hover/item:text-gray-800 transition-colors duration-200">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="relative text-center">
                <div className="text-sm text-gray-500 font-light mb-8">
                  {t('pricing.shipping')}
                </div>
                <button onClick={openContactForm} className="w-full bg-gray-900 text-white font-bold py-4 rounded-xl hover:bg-gray-800 transition-all duration-300 text-lg tracking-wide transform hover:scale-105 shadow-lg hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-gray-300">
                  {t('hero.order')}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
