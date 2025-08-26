import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

interface VideoPopupProps {
  videoSrc: string;
  onClose: () => void;
}

const VideoPopup: React.FC<VideoPopupProps> = ({ videoSrc, onClose }) => {
  const popupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (popupRef.current && !popupRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4 animate-fade-in-up">
      <div ref={popupRef} className="relative w-full max-w-4xl bg-black rounded-lg shadow-2xl overflow-hidden">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white hover:text-gray-300 z-10 p-2 bg-black/50 rounded-full transition-all duration-300"
          aria-label="Close video"
        >
          <X size={24} />
        </button>
        <div className="aspect-video">
          <video
            src={videoSrc}
            className="w-full h-full"
            controls
            autoPlay
            loop
            playsInline
          />
        </div>
      </div>
    </div>
  );
};

export default VideoPopup;