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
  en: {
    home: 'Home', searchPapers: 'Search papers', docs: 'Docs', knowledge: 'Knowledge', chat: 'Chat', upload: 'Upload',
    switchArabic: 'العربية', switchEnglish: 'English', welcome: 'How can I help you learn or research today?',
    knowledgeBase: 'Knowledge Base', knowledgeDescription: 'The papers Munin searches, by topic, research group and contributor.',
    back: 'Back', noPapersYet: 'No papers yet.', uploadPapers: 'Upload papers', papers: 'Papers',
    approximatePapers: 'Papers (approx.)', topics: 'Topics', researchGroups: 'Research Groups', contributors: 'Contributors',
    noPapersUploaded: 'No papers uploaded yet', browsePapers: 'Browse papers', discussInChat: 'Discuss in chat',
    showLess: 'Show less', showAllResearchGroups: 'Show all research groups', searchTopics: 'Search topics',
    searchTopicsPlaceholder: 'Search topics...', results: 'results', total: 'total', showAllTopics: 'Show all topics',
    noTopicsMatching: 'No topics matching', sortPapers: 'Sort papers', newestFirst: 'Newest first',
    oldestFirst: 'Oldest first', recentlyAdded: 'Recently added', noPapersHereYet: 'No papers here yet.',
    couldNotLoadPapers: 'Could not load the papers.', loadMore: 'Load more', loading: 'Loading...',
    loadingPapers: 'Loading papers...', downloadPdf: 'Download PDF'
  },
  ar: {
    home: 'الرئيسية', searchPapers: 'البحث في الأوراق العلمية', docs: 'التوثيق', knowledge: 'المعرفة', chat: 'المحادثة', upload: 'رفع الملفات',
    switchArabic: 'العربية', switchEnglish: 'English', welcome: 'كيف يمكنني مساعدتك في التعلّم أو البحث اليوم؟',
    knowledgeBase: 'قاعدة المعرفة', knowledgeDescription: 'الأوراق العلمية التي يبحث فيها مونين، حسب الموضوع والمجموعة البحثية والمساهم.',
    back: 'رجوع', noPapersYet: 'لا توجد أوراق علمية بعد.', uploadPapers: 'ارفع أوراقاً علمية', papers: 'الأوراق العلمية',
    approximatePapers: 'الأوراق العلمية (تقريباً)', topics: 'الموضوعات', researchGroups: 'المجموعات البحثية', contributors: 'المساهمون',
    noPapersUploaded: 'لم تُرفع أوراق علمية بعد', browsePapers: 'تصفح الأوراق', discussInChat: 'ناقش في المحادثة',
    showLess: 'عرض أقل', showAllResearchGroups: 'عرض جميع المجموعات البحثية', searchTopics: 'ابحث في الموضوعات',
    searchTopicsPlaceholder: 'ابحث عن موضوع...', results: 'نتائج', total: 'الإجمالي', showAllTopics: 'عرض جميع الموضوعات',
    noTopicsMatching: 'لا توجد موضوعات تطابق', sortPapers: 'ترتيب الأوراق', newestFirst: 'الأحدث أولاً',
    oldestFirst: 'الأقدم أولاً', recentlyAdded: 'المضافة حديثاً', noPapersHereYet: 'لا توجد أوراق علمية هنا بعد.',
    couldNotLoadPapers: 'تعذّر تحميل الأوراق العلمية.', loadMore: 'تحميل المزيد', loading: 'جارٍ التحميل...',
    loadingPapers: 'جارٍ تحميل الأوراق العلمية...', downloadPdf: 'تحميل PDF'
  },
} as const;
