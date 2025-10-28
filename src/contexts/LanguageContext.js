import React, { createContext, useContext, useEffect, useState } from 'react';
import { I18nManager } from 'react-native';
import i18n, { changeLanguage, getSavedLanguage } from '../i18n';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState('ar');
  const [isRTL, setIsRTL] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initLanguage = async () => {
      try {
        const savedLanguage = await getSavedLanguage();
        setCurrentLanguage(savedLanguage);
        setIsRTL(savedLanguage === 'ar');
        
        // Apply RTL/LTR
        I18nManager.forceRTL(savedLanguage === 'ar');
        
        // Change i18n language if different
        if (i18n.language !== savedLanguage) {
          await i18n.changeLanguage(savedLanguage);
        }
      } catch (error) {
        console.error('Error initializing language:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    initLanguage();
  }, []);

  const handleChangeLanguage = async (language) => {
    try {
      await changeLanguage(language);
      setCurrentLanguage(language);
      setIsRTL(language === 'ar');
      
      // Apply RTL/LTR
      I18nManager.forceRTL(language === 'ar');
      
    } catch (error) {
      console.error('Error changing language:', error);
    }
  };

  const toggleLanguage = () => {
    const newLanguage = currentLanguage === 'ar' ? 'en' : 'ar';
    handleChangeLanguage(newLanguage);
  };

  const value = {
    currentLanguage,
    isRTL,
    changeLanguage: handleChangeLanguage,
    toggleLanguage,
    isLoading,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
