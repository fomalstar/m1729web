import React from 'react';
import { Instagram, Facebook, Twitter } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer id="contact" className="bg-gray-900 text-white py-20">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <h4 className="text-4xl font-thin mb-8 tracking-[0.2em]">M1729</h4>
            <p className="text-gray-400 leading-relaxed mb-8 max-w-md font-light text-lg">
              {t('footer.description')}
            </p>
            <div className="flex space-x-6">
              <a href="#" className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-all duration-300 hover:scale-110">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-all duration-300 hover:scale-110">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-all duration-300 hover:scale-110">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h5 className="text-xl font-light mb-8 tracking-wide">{t('footer.product.title')}</h5>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#product" className="hover:text-white transition-colors duration-300 font-light">{t('footer.product.handcream')}</a></li>
              <li><a href="#ingredients" className="hover:text-white transition-colors duration-300 font-light">{t('footer.product.ingredients')}</a></li>
              <li><a href="#gallery" className="hover:text-white transition-colors duration-300 font-light">{t('footer.product.gallery')}</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors duration-300 font-light">{t('footer.product.pricing')}</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-xl font-light mb-8 tracking-wide">{t('footer.support.title')}</h5>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors duration-300 font-light">{t('footer.support.contact')}</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-300 font-light">{t('footer.support.shipping')}</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-300 font-light">{t('footer.support.returns')}</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-300 font-light">{t('footer.support.faq')}</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-12 text-center">
          <p className="text-gray-400 text-sm font-light tracking-wide">
            {t('footer.copyright')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;