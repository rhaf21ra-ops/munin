import { useEffect, useState } from 'react';

export type Language = 'en' | 'ar';
const STORAGE_KEY = 'munin_language';
const CHANGE_EVENT = 'munin:language-change';

function readLanguage(): Language {
  try { return localStorage.getItem(STORAGE_KEY) === 'ar' ? 'ar' : 'en'; }
  catch { return 'en'; }
}

function publishLanguage(language: Language) {
  try { localStorage.setItem(STORAGE_KEY, language); } catch { /* session-only fallback */ }
  window.dispatchEvent(new CustomEvent<Language>(CHANGE_EVENT, { detail: language }));
}

export function useLanguage() {
  const [language, setCurrentLanguage] = useState<Language>(readLanguage);
  useEffect(() => {
    const sync = (event?: Event) => {
      const next = event instanceof CustomEvent && (event.detail === 'ar' || event.detail === 'en') ? event.detail : readLanguage();
      setCurrentLanguage(next);
    };
    window.addEventListener(CHANGE_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => { window.removeEventListener(CHANGE_EVENT, sync); window.removeEventListener('storage', sync); };
  }, []);
  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dir = language === 'ar' ? 'rtl' : 'ltr';
    root.dataset.language = language;
  }, [language]);
  const setLanguage = (next: Language) => publishLanguage(next);
  const toggleLanguage = () => publishLanguage(language === 'en' ? 'ar' : 'en');
  return { language, setLanguage, toggleLanguage, isArabic: language === 'ar' };
}

export const messages = {
  en: { home: 'Home', searchPapers: 'Search papers', docs: 'Docs', knowledge: 'Knowledge', chat: 'Chat', upload: 'Upload', switchArabic: 'العربية', switchEnglish: 'English', welcome: 'How can I help you learn or research today?' },
  ar: { home: 'الرئيسية', searchPapers: 'البحث في الأوراق العلمية', docs: 'التوثيق', knowledge: 'المعرفة', chat: 'المحادثة', upload: 'رفع الملفات', switchArabic: 'العربية', switchEnglish: 'English', welcome: 'كيف يمكنني مساعدتك في التعلّم أو البحث اليوم؟' },
} as const;
