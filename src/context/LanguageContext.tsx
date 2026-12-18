import React, { createContext, useContext } from 'react';

export type Language = 'en';

export const TRANSLATIONS: Record<string, { en: string }> = {
  brandTagline: {
    en: 'Fresh from Our Farm, Delivered with Care.',
  },
  heroTitle: {
    en: 'Fresh Dairy, Closer to Home.',
  },
  heroSubtitle: {
    en: 'Pure A2 Gir cow milk, whole buffalo milk, and traditional artisanal dairy products sourced responsibly from Telangana farm pastures and delivered cold to your doorstep every morning.',
  },
  shopProducts: {
    en: 'Shop Dairy Products',
  },
  exploreOurFarm: {
    en: 'Explore Our Farm',
  },
  checkPincode: {
    en: 'Check Delivery in Your Area',
  },
  howItWorks: {
    en: 'How It Works',
  },
  browse: {
    en: '1. Browse & Subscribe',
  },
  prepare: {
    en: '2. Farm Milking & Lab Tested',
  },
  coldChain: {
    en: '3. 4°C Cold Chain Chilling',
  },
  deliver: {
    en: '4. Early Morning Doorstep Delivery',
  },
  demoNotice: {
    en: 'Demo Mode: Safe simulated environment for Quantum Dairy Farm frontend evaluation.',
  },
};

interface LanguageContextType {
  language: 'en';
  setLanguage: (lang: 'en') => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const language = 'en';
  const setLanguage = () => {};

  const t = (key: string): string => {
    if (TRANSLATIONS[key] && TRANSLATIONS[key].en) {
      return TRANSLATIONS[key].en;
    }
    return key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
