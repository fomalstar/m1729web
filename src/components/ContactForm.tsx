import React, { useEffect, useRef, useState } from 'react';
import { X, Mail, Phone } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface ContactFormProps {
  onClose: () => void;
}

const ContactForm: React.FC<ContactFormProps> = ({ onClose }) => {
  const { t } = useLanguage();
  const formRef = useRef<HTMLDivElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (formRef.current && !formRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [onClose]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    const myForm = event.target as HTMLFormElement;
    const formData = new FormData(myForm);

    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(formData as any).toString(),
    })
      .then(() => {
        setIsSubmitted(true);
        setIsSubmitting(false);
      })
      .catch((error) => {
        alert(error);
        setIsSubmitting(false);
      });
  };

  if (isSubmitted) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
        <div ref={formRef} className="bg-white rounded-2xl p-10 max-w-lg w-full shadow-2xl relative animate-fade-in-up text-center">
          <h2 className="text-3xl font-thin text-gray-800 mb-4">Благодарим Ви!</h2>
          <p className="text-gray-600">Вашата поръчка е получена.</p>
          <button 
            onClick={onClose} 
            className="mt-8 w-full bg-gray-900 text-white font-bold py-4 rounded-xl hover:bg-gray-800 transition-all duration-300"
          >
            Затвори
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
      <div ref={formRef} className="bg-white rounded-2xl p-10 max-w-lg w-full shadow-2xl relative animate-fade-in-up">
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-800 hover:bg-gray-100 rounded-full p-2 transition-all duration-300"
          aria-label="Close form"
        >
          <X size={24} />
        </button>
        
        <div className="text-center mb-8">
          <h2 className="text-4xl font-thin text-gray-800 mb-4">{t('contact.title')}</h2>
          <div className="w-24 h-px bg-gray-200 mx-auto"></div>
        </div>
        
        <div className="mb-8 text-center">
          <div className="flex justify-center items-center space-x-6 text-gray-600">
            <a href="mailto:m1729care@gmail.com" className="flex items-center hover:text-gray-900 transition-colors duration-300">
              <Mail size={20} className="mr-2" />
              <span>m1729care@gmail.com</span>
            </a>
            <a href="tel:+359877001729" className="flex items-center hover:text-gray-900 transition-colors duration-300">
              <Phone size={20} className="mr-2" />
              <span>+359877001729</span>
            </a>
          </div>
        </div>

        <p className="text-center text-xl font-light text-gray-600 mb-6">{t('contact.form_intro')}</p>

        <form name="contact" method="POST" data-netlify="true" onSubmit={handleSubmit}>
          <input type="hidden" name="form-name" value="contact" />
          <div className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">{t('contact.name')}</label>
              <input 
                type="text" 
                id="name" 
                name="name"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-800 focus:border-gray-800 transition-all duration-300" 
                placeholder="Вашето име"
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">{t('contact.email')}</label>
              <input 
                type="email" 
                id="email" 
                name="email"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-800 focus:border-gray-800 transition-all duration-300" 
                placeholder="Вашият имейл"
                required
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">{t('contact.message')}</label>
              <textarea 
                id="message" 
                name="message"
                rows={4} 
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-800 focus:border-gray-800 transition-all duration-300"
                placeholder="Вашата поръчка или запитване"
                required
              ></textarea>
            </div>
          </div>
          <div className="mt-8">
            <button 
              type="submit" 
              className="w-full bg-gray-900 text-white font-bold py-4 rounded-xl hover:bg-gray-800 transition-all duration-300 text-lg tracking-wide transform hover:scale-105 shadow-lg hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-gray-300 disabled:opacity-50"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Изпращане...' : t('contact.submit')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;
