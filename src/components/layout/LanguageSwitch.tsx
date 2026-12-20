import { useApp } from '../../context/AppContext';
import type { Language } from '../../types';

interface LanguageSwitchProps {
  compact?: boolean;
}

export function LanguageSwitch({ compact = false }: LanguageSwitchProps) {
  const { language, setLanguage, t } = useApp();

  const handleSelect = (lang: Language) => {
    setLanguage(lang);
  };

  return (
    <div
      role="group"
      aria-label={t.nav.switchLang}
      className="inline-flex items-center rounded-xl bg-paper-warm border border-line p-1 shrink-0"
    >
      <button
        type="button"
        onClick={() => handleSelect('en')}
        aria-pressed={language === 'en'}
        className={`rounded-lg font-semibold whitespace-nowrap shrink-0 transition-colors min-h-[34px] ${
          compact ? 'px-2.5 text-xs' : 'px-3.5 py-1.5 text-sm min-h-[40px]'
        } ${
          language === 'en'
            ? 'bg-surface text-ink shadow-sm'
            : 'text-ink-muted hover:text-ink'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => handleSelect('hi')}
        aria-pressed={language === 'hi'}
        className={`rounded-lg font-semibold whitespace-nowrap shrink-0 transition-colors min-h-[34px] ${
          compact ? 'px-2.5 text-xs' : 'px-3.5 py-1.5 text-sm min-h-[40px]'
        } ${
          language === 'hi'
            ? 'bg-surface text-ink shadow-sm'
            : 'text-ink-muted hover:text-ink'
        }`}
      >
        हिन्दी
      </button>
    </div>
  );
}
