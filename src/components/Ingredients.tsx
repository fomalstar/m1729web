import React from 'react';
import { Leaf, Droplets, Sparkles, Shield } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Ingredients = () => {
  const { t } = useLanguage();

  const ingredients = [
    {
      icon: Leaf,
      name: t('ingredients.bakuchiol'),
      description: t('ingredients.bakuchiol.desc')
    },
    {
      icon: Droplets,
      name: t('ingredients.oils'),
      description: t('ingredients.oils.desc')
    },
    {
      icon: Sparkles,
      name: t('ingredients.vitamins'),
      description: t('ingredients.vitamins.desc')
    },
    {
      icon: Shield,
      name: t('ingredients.texture'),
      description: t('ingredients.texture.desc')
    }
  ];

  return (
    <section id="ingredients" className="py-32 bg-gradient-to-b from-gray-50 to-white relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <div className="mb-6">
            <span className="inline-block w-8 h-px bg-gray-400 mr-3"></span>
            <span className="text-xs text-gray-500 uppercase tracking-[0.3em]">{t('ingredients.subtitle')}</span>
            <span className="inline-block w-8 h-px bg-gray-400 ml-3"></span>
          </div>
          <h3 className="text-5xl font-thin text-gray-800 mb-8 tracking-wide">
            {t('ingredients.title')}
          </h3>
          <div className="w-32 h-px bg-gradient-to-r from-transparent via-gray-400 to-transparent mx-auto mb-10"></div>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed font-light">
            {t('ingredients.description')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {ingredients.map((ingredient, index) => (
            <div 
              key={index}
              className="group text-center p-10 bg-white rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-3 border border-gray-100 hover:border-gray-200 relative overflow-hidden"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-gray-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-8 group-hover:bg-gray-900 transition-all duration-500 group-hover:scale-110">
                <ingredient.icon className="w-10 h-10 text-gray-600 group-hover:text-white transition-colors duration-500" />
              </div>
              <h4 className="relative text-xl font-light text-gray-800 mb-6 tracking-wide leading-tight group-hover:text-gray-900">
                {ingredient.name}
              </h4>
              <p className="relative text-gray-600 leading-relaxed text-sm font-light group-hover:text-gray-700">
                {ingredient.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Ingredients;