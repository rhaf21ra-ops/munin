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
    loadingPapers: 'Loading papers...', downloadPdf: 'Download PDF',
    settings: 'Settings', appearance: 'Appearance', account: 'Account', profilePicture: 'Profile picture', uploadPhoto: 'Upload photo', imageLimit: 'Image up to 150 KB', remove: 'Remove', notSaved: 'Not saved yet. Use Save below.', fullName: 'Full name', yourFullName: 'Your full name', nicknamePrompt: 'What should Munin call you?', nicknamePlaceholder: 'A name, nickname, whatever you like', nicknameHint: 'This is used in greetings like', muninProfile: 'How Munin works with you', muninProfileHint: 'Tell Munin about yourself and how you would like it to respond. Munin reads this at the start of every chat.', aboutYou: 'About you', responseStyle: 'How should Munin respond?', timezone: 'Timezone', notSet: 'Not set', apiKeys: 'API Keys', quickStart: 'Quick start', openPreviews: 'Open previews automatically', never: 'Never', noApiKeys: 'No API keys yet. Create one to get started.', revoked: 'Revoked', changeProfilePicture: 'Change profile picture', removeProfilePicture: 'Remove profile picture', temporaryChat: 'Temporary chat', artifacts: 'Artifacts', sources: 'Sources', chosen: 'chosen', chatReported: 'Chat reported', reportChat: 'Report this chat', newChat: 'New chat', chatOptions: 'Chat options', switchTheme: 'Switch to theme', uploadFile: 'Upload file', unavailableTemporary: 'Not available in temporary chats', chooseSources: 'Choose sources', deepResearch: 'Deep Research', searchKnowledge: 'Type to search knowledge...', searchGroupsTopics: 'Search groups, topics, contributors', startVoiceCall: 'Start voice call', stopGenerating: 'Stop generating', removeAttachment: 'Remove attachment', turnOffDeepResearch: 'Turn off Deep Research', attach: 'Attach', dropFiles: 'Drop files to attach', supportedFiles: 'PDF, TXT, MD, DOCX, or images', uploadImage: 'Upload image', researchRunning: 'A research report is already running', researchBackground: 'Slower, multi-source report that runs in the background', searching: 'Searching:'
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
    loadingPapers: 'جارٍ تحميل الأوراق العلمية...', downloadPdf: 'تحميل PDF',
    settings: 'الإعدادات', appearance: 'المظهر', account: 'الحساب', profilePicture: 'الصورة الشخصية', uploadPhoto: 'رفع صورة', imageLimit: 'صورة بحجم يصل إلى 150 كيلوبايت', remove: 'إزالة', notSaved: 'لم تُحفظ التغييرات بعد. استخدم زر الحفظ أدناه.', fullName: 'الاسم الكامل', yourFullName: 'اكتب اسمك الكامل', nicknamePrompt: 'كيف يناديك مونين؟', nicknamePlaceholder: 'اسمك أو لقبك المفضل', nicknameHint: 'يُستخدم هذا الاسم في عبارات الترحيب مثل', muninProfile: 'كيف يعمل مونين معك', muninProfileHint: 'أخبر مونين عن نفسك وكيف تفضّل أن يجيبك. يقرأ مونين هذه المعلومات في بداية كل محادثة.', aboutYou: 'نبذة عنك', responseStyle: 'كيف تفضّل أن تكون الإجابات؟', timezone: 'المنطقة الزمنية', notSet: 'غير محدد', apiKeys: 'مفاتيح API', quickStart: 'البدء السريع', openPreviews: 'فتح المعاينات تلقائياً', never: 'أبداً', noApiKeys: 'لا توجد مفاتيح API بعد. أنشئ مفتاحاً للبدء.', revoked: 'ملغى', changeProfilePicture: 'تغيير الصورة الشخصية', removeProfilePicture: 'إزالة الصورة الشخصية', temporaryChat: 'محادثة مؤقتة', artifacts: 'المخرجات', sources: 'المصادر', chosen: 'محدد', chatReported: 'تم الإبلاغ عن المحادثة', reportChat: 'الإبلاغ عن المحادثة', newChat: 'محادثة جديدة', chatOptions: 'خيارات المحادثة', switchTheme: 'التبديل إلى المظهر', uploadFile: 'رفع ملف', unavailableTemporary: 'غير متاح في المحادثات المؤقتة', chooseSources: 'اختيار المصادر', deepResearch: 'بحث معمّق', searchKnowledge: 'اكتب للبحث في المعرفة...', searchGroupsTopics: 'ابحث في المجموعات والموضوعات والمساهمين', startVoiceCall: 'بدء مكالمة صوتية', stopGenerating: 'إيقاف التوليد', removeAttachment: 'إزالة المرفق', turnOffDeepResearch: 'إيقاف البحث المعمّق', attach: 'إرفاق', dropFiles: 'أفلت الملفات لإرفاقها', supportedFiles: 'PDF وTXT وMD وDOCX والصور', uploadImage: 'رفع صورة', researchRunning: 'يوجد تقرير بحثي قيد التنفيذ بالفعل', researchBackground: 'تقرير أبطأ ومتعدد المصادر يعمل في الخلفية', searching: 'جارٍ البحث:'
  },
} as const;
