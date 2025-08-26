import React, { createContext, useContext, useState, ReactNode } from 'react';

interface VideoPopupContextType {
  isPopupOpen: boolean;
  openPopup: () => void;
  closePopup: () => void;
}

const VideoPopupContext = createContext<VideoPopupContextType | undefined>(undefined);

export const VideoPopupProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isPopupOpen, setPopupOpen] = useState(false);

  const openPopup = () => setPopupOpen(true);
  const closePopup = () => setPopupOpen(false);

  return (
    <VideoPopupContext.Provider value={{ isPopupOpen, openPopup, closePopup }}>
      {children}
    </VideoPopupContext.Provider>
  );
};

export const useVideoPopup = () => {
  const context = useContext(VideoPopupContext);
  if (context === undefined) {
    throw new Error('useVideoPopup must be used within a VideoPopupProvider');
  }
  return context;
};