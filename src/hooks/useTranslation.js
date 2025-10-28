import { useTranslation } from 'react-i18next';

export const useAppTranslation = () => {
  const { t, i18n } = useTranslation();
  
  return {
    t,
    i18n,
    isRTL: i18n.language === 'ar',
    currentLanguage: i18n.language,
  };
};
