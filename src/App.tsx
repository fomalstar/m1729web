import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import ProductShowcase from './components/ProductShowcase';
import Ingredients from './components/Ingredients';
import Gallery from './components/Gallery';
import Pricing from './components/Pricing';
import Footer from './components/Footer';
import { useContactForm } from './contexts/ContactFormContext';
import ContactForm from './components/ContactForm';
import { useVideoPopup } from './contexts/VideoPopupContext';
import VideoPopup from './components/VideoPopup';

function App() {
  const { isContactFormOpen, closeContactForm } = useContactForm();
  const { isPopupOpen, closePopup } = useVideoPopup();

  return (
    <>
      <div className="min-h-screen">
        <Navigation />
        <Hero />
        <ProductShowcase />
        <Ingredients />
        <Gallery />
        <Pricing />
        <Footer />
      </div>
      {isContactFormOpen && <ContactForm onClose={closeContactForm} />}
      {isPopupOpen && (
        <VideoPopup
          videoSrc="/m1729-story.mp4"
          onClose={closePopup}
        />
      )}
    </>
  );
}

export default App;