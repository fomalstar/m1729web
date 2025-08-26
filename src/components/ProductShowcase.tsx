import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useContactForm } from '../contexts/ContactFormContext';

const ProductShowcase = () => {
  const { t } = useLanguage();
  const { openContactForm } = useContactForm();

  return (
    <section id="product" className="py-32 bg-white relative overflow-hidden">
      {/* Geometric patterns */}
      <div className="absolute inset-0 opacity-3">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="grid grid-cols-20 h-full">
            {Array.from({ length: 400 }).map((_, i) => (
              <div key={i} className="border-r border-b border-gray-200"></div>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <div className="mb-6">
            <span className="inline-block w-8 h-px bg-gray-400 mr-3"></span>
            <span className="text-xs text-gray-500 uppercase tracking-[0.3em]">{t('product.subtitle')}</span>
            <span className="inline-block w-8 h-px bg-gray-400 ml-3"></span>
          </div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-gray-100 to-gray-200 rounded-3xl opacity-20 blur-xl"></div>
              <img 
                src="/m1729 product.jpg" 
                alt="M1729 Hand Cream Formula" 
                className="relative w-full h-96 object-cover rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-700 hover:scale-105"
              />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 text-xs font-medium text-gray-800 shadow-lg">
                Premium Formula
              </div>
            </div>
            <div className="text-center mt-8">
              <button onClick={openContactForm} className="bg-gray-900 text-white font-bold py-4 px-12 rounded-xl hover:bg-gray-800 transition-all duration-300 text-lg tracking-wide transform hover:scale-105 shadow-lg hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-gray-300">
                {t('hero.order')}
              </button>
            </div>
          </div>

          <div className="space-y-8">
            <div className="animate-fade-in-left">
              <h3 className="text-5xl font-thin text-gray-800 mb-8 tracking-wide leading-tight">
                {t('product.title')}
              </h3>
              <div className="w-20 h-px bg-gradient-to-r from-gray-400 to-transparent mb-10"></div>
              <p className="text-xl text-gray-600 leading-relaxed mb-10 font-light">
                {t('product.description')}
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center space-x-4 p-6 bg-gradient-to-r from-blue-50 to-gray-50 rounded-xl hover:shadow-lg transition-all duration-300 group">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-2xl">💧</span>
                </div>
                <div>
                  <div className="font-medium text-gray-800">{t('product.hydration')}</div>
                  <div className="text-sm text-gray-500">24-часова защита</div>
                </div>
              </div>
              <div className="flex items-center space-x-4 p-6 bg-gradient-to-r from-green-50 to-gray-50 rounded-xl hover:shadow-lg transition-all duration-300 group">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-2xl">🌿</span>
                </div>
                <div>
                  <div className="font-medium text-gray-800">{t('product.natural')}</div>
                  <div className="text-sm text-gray-500">С бакучиол и природни масла</div>
                </div>
              </div>
              <div className="flex items-center space-x-4 p-6 bg-gradient-to-r from-pink-50 to-gray-50 rounded-xl hover:shadow-lg transition-all duration-300 group">
                <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center">
                  <span className="text-2xl">🌸</span>
                </div>
                <div>
                  <div className="font-medium text-gray-800">{t('product.texture')}</div>
                  <div className="text-sm text-gray-500">{t('product.texture.desc')}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
