import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { content, type Lang } from './i18n';

type LanguageContextValue = {
  language: Lang;
  setLanguage: (lang: Lang) => void;
  t: (typeof content)[Lang];
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = 'aiport-lang';

/** Storage can be blocked (private mode, embedded views); never let that break the page. */
const readSaved = (): Lang | null => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === 'tr' || saved === 'en' ? saved : null;
  } catch {
    return null;
  }
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Lang>('tr');

  // The server always renders Turkish; restore the visitor's choice after hydration.
  useEffect(() => {
    const saved = readSaved();
    if (saved) setLanguageState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  // Persist only an explicit choice. Writing from an effect would store the
  // default before the saved value is applied and lose it on the next load.
  const setLanguage = useCallback((lang: Lang) => {
    setLanguageState(lang);
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* storage unavailable: the choice lasts for this visit only */
    }
  }, []);

  const value = useMemo(
    () => ({ language, setLanguage, t: content[language] }),
    [language, setLanguage]
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
