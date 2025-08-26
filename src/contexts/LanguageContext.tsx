import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'en' | 'bg';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Navigation
    'nav.product': 'Product',
    'nav.ingredients': 'Ingredients',
    'nav.gallery': 'Gallery',
    'nav.pricing': 'Pricing',
    'nav.contact': 'Contact',
    
    // Hero Section
    'hero.subtitle': 'Luxury Skincare',
    'hero.title': 'M1729',
    'hero.product': 'LUXURY HAND CREAM',
    'hero.description': 'Immerse yourself in a world of tenderness with M1729 – premium hand cream created to restore, smooth and rejuvenate skin through the power of nature and cosmetic innovations.',
    'hero.discover': 'Discover More',
    'hero.watch': 'Watch Story',
    'hero.order': 'Order Now',
    
    // Product Showcase
    'product.subtitle': 'Premium Formula',
    'product.title': 'Pure Nature. Visible Results. True Luxury.',
    'product.description': 'M1729 combines the power of bakuchiol with 7 nourishing oils and vitamins B3 + E. Deep hydration with lightness and care with a luxurious feel.',
    'product.hydration': 'Deep Hydration',
    'product.natural': 'Rejuvenating Effect',
    'product.texture': 'Velvety Softness',
    'product.texture.desc': 'Non-greasy finish',
    
    // Ingredients
    'ingredients.subtitle': 'Pure Excellence',
    'ingredients.title': 'Nature\'s Finest Selection',
    'ingredients.description': 'With bakuchiol, shea, mango, avocado, rosehip, almond, olive and jojoba oils, plus vitamins B3 and E.',
    'ingredients.bakuchiol': 'Bakuchiol',
    'ingredients.bakuchiol.desc': 'Natural retinol alternative that stimulates cell renewal, smooths and brightens skin tone without irritation.',
    'ingredients.oils': '7 Nourishing Oils',
    'ingredients.oils.desc': 'Shea, mango, avocado, rosehip, almond, olive and jojoba oils deeply hydrate, soften and restore the skin barrier.',
    'ingredients.vitamins': 'Vitamins B3 & E',
    'ingredients.vitamins.desc': 'Powerful antioxidants that protect against premature aging, improve elasticity and even skin tone.',
    'ingredients.texture': 'Light Texture',
    'ingredients.texture.desc': 'Velvety texture with non-greasy finish, suitable for daily use and sensitive skin.',
    
    // Gallery
    'gallery.subtitle': 'Visual Story',
    'gallery.title': 'Product Gallery',
    
    // Pricing
    'pricing.subtitle': 'Accessible Luxury',
    'pricing.title': 'Luxury Within Reach',
    'pricing.description': 'Experience premium skincare without the premium price tag. Our commitment to accessible luxury means exceptional quality at an exceptional value.',
    'pricing.product': 'M1729 Hand Cream',
    'pricing.price': '',
    'pricing.size': '30ml - 9.99EUR',
    'pricing.size2': '200ml - 29.99EUR',
    'pricing.feature1': '24-hour deep hydration',
    'pricing.feature2': 'Bakuchiol + 7 nourishing oils',
    'pricing.feature3': 'Rejuvenating effect',
    'pricing.feature4': 'Velvety softness, non-greasy',
    'pricing.feature5': 'Dermatologically tested',
    'pricing.feature6': 'Suitable for sensitive skin',
    'pricing.addToCart': 'Add to Cart',
    'pricing.shipping': 'Free shipping on orders over $50',
    
    // Footer
    'footer.description': 'Redefining luxury skincare with premium ingredients and accessible pricing. Experience the difference that quality makes.',
    'footer.product.title': 'Product',
    'footer.product.handcream': 'Hand Cream',
    'footer.product.ingredients': 'Ingredients',
    'footer.product.gallery': 'Gallery',
    'footer.product.pricing': 'Pricing',
    'footer.support.title': 'Support',
    'footer.support.contact': 'Contact Us',
    'footer.support.shipping': 'Shipping',
    'footer.support.returns': 'Returns',
    'footer.support.faq': 'FAQ',
    'footer.copyright': '© 2024 M1729. All rights reserved. Crafted with precision and care.',
    
    // Cart
    'cart.title': 'Shopping Cart',
    'cart.empty': 'Your cart is empty',
    'cart.total': 'Total',
    'cart.checkout': 'Proceed to Checkout',
    'cart.quantity': 'Quantity',
    'cart.remove': 'Remove',
    
    // Order
    'order.success': 'Order placed successfully!',
    'order.error': 'Error placing order. Please try again.',

    // Contact Form
    'contact.title': 'Order Now',
    'contact.info': 'Order Now',
    'contact.form_intro': 'Write to us:',
    'contact.name': 'Name',
    'contact.email': 'Email',
    'contact.message': 'Message',
    'contact.submit': 'Send Order',
  },
  bg: {
    // Navigation
    'nav.product': 'Продукт',
    'nav.ingredients': 'Съставки',
    'nav.gallery': 'Галерия',
    'nav.pricing': 'Цени',
    'nav.contact': 'Контакт',
    
    // Hero Section
    'hero.subtitle': 'Луксозна Козметика',
    'hero.title': 'M1729',
    'hero.product': 'ЛУКСОЗЕН КРЕМ ЗА РЪЦЕ',
    'hero.description': 'Потопете се в свят на нежност с М1729 – премиум крем за ръце, създаден да възстановява, изглажда и подмладява кожата чрез силата на природата и иновациите в козметиката.',
    'hero.discover': 'Открийте Повече',
    'hero.watch': 'Гледайте Историята',
    'hero.order': 'Заявете поръчка',
    
    // Product Showcase
    'product.subtitle': 'Премиум Формула',
    'product.title': 'Чиста природа. Видим резултат. Истински лукс.',
    'product.description': 'М1729 – крем за ръце, който комбинира силата на бакучиол с 7 подхранващи масла и витамини В3 + Е. Дълбока хидратация с лекота и грижа с усещане за лукс.',
    'product.hydration': 'Дълбока хидратация',
    'product.natural': 'Подмладяващ ефект',
    'product.texture': 'Кадифена мекота',
    'product.texture.desc': 'без мазен филм',
    
    // Ingredients
    'ingredients.subtitle': 'Чиста Превъзходност',
    'ingredients.title': 'Най-доброто от природата',
    'ingredients.description': 'С бакучиол, масла от шии, манго, авокадо, шипка, бадем, маслина и жожоба, витамини В3 и Е.',
    'ingredients.bakuchiol': 'Бакучиол',
    'ingredients.bakuchiol.desc': 'Естествена алтернатива на ретинола, която стимулира обновяването на клетките, изглажда и изсветлява тена, без да дразни кожата.',
    'ingredients.oils': '7 Подхранващи масла',
    'ingredients.oils.desc': 'Шии, манго, авокадо, шипка, бадем, маслина и жожоба – дълбоко хидратират, омекотяват и възстановяват кожната бариера.',
    'ingredients.vitamins': 'Витамини В3 и Е',
    'ingredients.vitamins.desc': 'Силни антиоксиданти, които предпазват от преждевременно стареене, подобряват еластичността и изравняват тена на кожата.',
    'ingredients.texture': 'Лека текстура',
    'ingredients.texture.desc': 'Кадифена текстура с немазен завършек, подходящ за ежедневна употреба и за чувствителна кожа.',
    
    // Gallery
    'gallery.subtitle': 'Визуална История',
    'gallery.title': 'Продуктова Галерия',
    
    // Pricing
    'pricing.subtitle': 'Достъпен Лукс',
    'pricing.title': 'Лукс в Досег',
    'pricing.description': 'Изживейте премиум грижа за кожата без премиум цената. Нашият ангажимент към достъпния лукс означава изключително качество на изключителна стойност.',
    'pricing.product': 'M1729 Крем за Ръце',
    'pricing.price': '',
    'pricing.size': '30мл - 9.99EUR',
    'pricing.size2': '200мл - 29.99EUR',
    'pricing.feature1': '24-часова дълбока хидратация',
    'pricing.feature2': 'Бакучиол + 7 подхранващи масла',
    'pricing.feature3': 'Подмладяващ ефект',
    'pricing.feature4': 'Кадифена мекота, немазен',
    'pricing.feature5': 'Дерматологично тестван',
    'pricing.feature6': 'Подходящ за чувствителна кожа',
    'pricing.addToCart': 'Добави в Количката',
    'pricing.shipping': 'Безплатна доставка за поръчки над $50',
    
    // Footer
    'footer.description': 'Предефиниране на луксозната грижа за кожата с премиум съставки и достъпни цени. Изживейте разликата, която прави качеството.',
    'footer.product.title': 'Продукт',
    'footer.product.handcream': 'Крем за Ръце',
    'footer.product.ingredients': 'Съставки',
    'footer.product.gallery': 'Галерия',
    'footer.product.pricing': 'Цени',
    'footer.support.title': 'Поддръжка',
    'footer.support.contact': 'Свържете се с Нас',
    'footer.support.shipping': 'Доставка',
    'footer.support.returns': 'Връщания',
    'footer.support.faq': 'ЧЗВ',
    'footer.copyright': '© 2024 M1729. Всички права запазени. Изработено с прецизност и грижа.',
    
    // Cart
    'cart.title': 'Количка за Пазаруване',
    'cart.empty': 'Количката ви е празна',
    'cart.total': 'Общо',
    'cart.checkout': 'Продължи към Плащане',
    'cart.quantity': 'Количество',
    'cart.remove': 'Премахни',
    
    // Order
    'order.success': 'Поръчката е направена успешно!',
    'order.error': 'Грешка при направяне на поръчката. Моля, опитайте отново.',

    // Contact Form
    'contact.title': 'Заявете Поръчка',
    'contact.info': 'Заявете Поръчка',
    'contact.form_intro': 'Пишете ни:',
    'contact.name': 'Име',
    'contact.email': 'Имейл',
    'contact.message': 'Съобщение',
    'contact.submit': 'Изпрати поръчка',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('bg');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
