import { useLanguage } from '../lib/language';

export function LanguageToggle({ className = '' }: { className?: string }) {
  const { language, toggleLanguage } = useLanguage();
  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={language === 'en' ? 'Switch interface to Arabic' : 'Switch interface to English'}
      title={language === 'en' ? 'العربية' : 'English'}
      className={`inline-flex items-center justify-center min-h-8 px-2.5 rounded-md border border-border text-xs font-semibold text-text-secondary hover:text-text-primary hover:bg-bg-tertiary transition-colors cursor-pointer ${className}`}
    >
      {language === 'en' ? 'عربي' : 'EN'}
    </button>
  );
}
