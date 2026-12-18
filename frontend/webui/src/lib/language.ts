import { useEffect, useState } from 'react';

export type Language = 'en' | 'ar';

const STORAGE_KEY = 'munin_language';

export function useLanguage() {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'ar' ? 'ar' : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dir = language === 'ar' ? 'rtl' : 'ltr';
    root.dataset.language = language;
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Language still works for this session when storage is unavailable.
    }
  }, [language]);

  const toggleLanguage = () => setLanguage(current => current === 'en' ? 'ar' : 'en');
  return { language, setLanguage, toggleLanguage, isArabic: language === 'ar' };
}

export const messages = {
  en: {
    home: 'Home',
    searchPapers: 'Search papers',
    docs: 'Docs',
    knowledge: 'Knowledge',
    chat: 'Chat',
    upload: 'Upload',
    switchArabic: 'العربية',
    switchEnglish: 'English',
    welcome: 'How can I help you learn or research today?',
  },
  ar: {
    home: 'الرئيسية',
    searchPapers: 'البحث في الأوراق العلمية',
    docs: 'التوثيق',
    knowledge: 'المعرفة',
    chat: 'المحادثة',
    upload: 'رفع الملفات',
    switchArabic: 'العربية',
    switchEnglish: 'English',
    welcome: 'كيف يمكنني مساعدتك في التعلّم أو البحث اليوم؟',
  },
} as const;
