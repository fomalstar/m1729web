import React, { useState, useRef } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import Slider from 'react-slick';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Import slick carousel styles
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import './Gallery.css';

const Gallery = () => {
  const { t } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = useRef<Slider>(null);

  // Images for the gallery
  const images = [
    "/M1729-1.jpg",
    "/m1729-2.jpg",
    "/m1729-3.jpg",
    "/IMG_0158-1.jpg",
    
  ];

  // Custom arrow components for the slider
  const PrevArrow = (props: any) => {
    const { onClick } = props;
    return (
      <button 
        className="absolute left-4 top-1/2 z-10 transform -translate-y-1/2 w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-lg hover:bg-white transition-all duration-300"
        onClick={onClick}
      >
        <ChevronLeft className="w-6 h-6 text-gray-800" />
      </button>
    );
  };

  const NextArrow = (props: any) => {
    const { onClick } = props;
    return (
      <button 
        className="absolute right-4 top-1/2 z-10 transform -translate-y-1/2 w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-lg hover:bg-white transition-all duration-300"
        onClick={onClick}
      >
        <ChevronRight className="w-6 h-6 text-gray-800" />
      </button>
    );
  };

  // Settings for the slider
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    beforeChange: (_: number, next: number) => setCurrentSlide(next),
    customPaging: (i: number) => (
      <div
        className={`w-3 h-3 mx-1 rounded-full transition-all duration-300 ${
          i === currentSlide ? 'bg-gray-800 scale-125' : 'bg-gray-400'
        }`}
      />
    ),
    dotsClass: 'slick-dots custom-dots',
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        }
      }
    ]
  };

  const handleThumbnailClick = (index: number) => {
    if (sliderRef.current) {
      sliderRef.current.slickGoTo(index);
    }
  };

  return (
    <section id="gallery" className="py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <div className="mb-6">
            <span className="inline-block w-8 h-px bg-gray-400 mr-3"></span>
            <span className="text-xs text-gray-500 uppercase tracking-[0.3em]">{t('gallery.subtitle')}</span>
            <span className="inline-block w-8 h-px bg-gray-400 ml-3"></span>
          </div>
          <h3 className="text-5xl font-thin text-gray-800 mb-8 tracking-wide">
            {t('gallery.title')}
          </h3>
          <div className="w-32 h-px bg-gradient-to-r from-transparent via-gray-400 to-transparent mx-auto mb-10"></div>
        </div>

        {/* Main Gallery Slider */}
        <div className="max-w-5xl mx-auto">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <Slider ref={sliderRef} {...settings}>
              {images.map((image, index) => (
                <div key={index} className="outline-none">
                  <div className="relative aspect-[16/9] bg-gray-100">
                    <img 
                      src={image}
                      alt={`M1729 Hand Cream ${index + 1}`}
                      className="w-full h-full object-contain"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-50"></div>
                    <div className="absolute bottom-8 left-8 text-white">
                      <div className="text-2xl font-light tracking-[0.2em] mb-1">M1729</div>
                      <div className="text-sm text-gray-200 uppercase tracking-widest">Luxury Skincare</div>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>

        {/* Thumbnail Grid */}
        <div className="grid grid-cols-5 gap-4 mt-8 max-w-5xl mx-auto">
          {images.map((image, index) => (
            <div 
              key={index}
              className={`aspect-square rounded-lg overflow-hidden cursor-pointer transition-all duration-300 ${
                index === currentSlide ? 'ring-2 ring-gray-800 scale-105' : 'opacity-70 hover:opacity-100'
              }`}
              onClick={() => handleThumbnailClick(index)}
            >
              <img 
                src={image}
                alt={`Thumbnail ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
