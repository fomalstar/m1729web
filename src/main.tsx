import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { LanguageProvider } from './contexts/LanguageContext.tsx';
import { ContactFormProvider } from './contexts/ContactFormContext.tsx';
import { VideoPopupProvider } from './contexts/VideoPopupContext.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <ContactFormProvider>
        <VideoPopupProvider>
          <App />
        </VideoPopupProvider>
      </ContactFormProvider>
    </LanguageProvider>
  </StrictMode>
);