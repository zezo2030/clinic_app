import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Import translation files
import ar from './ar.json';
import en from './en.json';

// Initialize i18n
i18n
  .use(initReactI18next)
  .init({
    compatibilityJSON: 'v3',
    resources: {
      ar: {
        translation: ar,
      },
      en: {
        translation: en,
      },
    },
    lng: 'ar', // Default language
    fallbackLng: 'ar',
    debug: false, // Disable debug logs
    interpolation: {
      escapeValue: false,
    },
  });

// Function to change language
export const changeLanguage = async (language) => {
  try {
    await i18n.changeLanguage(language);
    await AsyncStorage.setItem('user-language', language);
  } catch (error) {
    console.error('Error changing language:', error);
  }
};

// Function to get saved language
export const getSavedLanguage = async () => {
  try {
    const savedLanguage = await AsyncStorage.getItem('user-language');
    return savedLanguage || 'ar';
  } catch (error) {
    console.error('Error getting saved language:', error);
    return 'ar';
  }
};

export default i18n;
