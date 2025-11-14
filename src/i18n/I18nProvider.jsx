import React, { createContext, useCallback, useContext, useMemo, useState, useEffect } from 'react';
import en from './locales/en.json';
import es from './locales/es.json';
import it from './locales/it.json';
import pt from './locales/pt.json';

const STORAGE_KEY = 'vijoshop:locale';
const FALLBACK_LOCALE = 'en';
const SUPPORTED_LOCALES = ['en', 'es', 'it', 'pt'];

const translations = {
  en,
  es,
  it,
  pt
};

const I18nContext = createContext({
  locale: FALLBACK_LOCALE,
  setLocale: () => {},
  availableLocales: SUPPORTED_LOCALES,
  t: (key) => key
});

const normalizeLocale = (value) => {
  if (!value || typeof value !== 'string') {
    return FALLBACK_LOCALE;
  }

  const candidate = value.toLowerCase().split(/[-_]/)[0];
  return SUPPORTED_LOCALES.includes(candidate) ? candidate : FALLBACK_LOCALE;
};

const getStoredLocale = () => {
  if (typeof window === 'undefined') {
    return undefined;
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored ? normalizeLocale(stored) : undefined;
  } catch (error) {
    console.warn('[i18n] Unable to read stored locale.', error); // eslint-disable-line no-console
    return undefined;
  }
};

const detectBrowserLocale = () => {
  if (typeof navigator === 'undefined') {
    return FALLBACK_LOCALE;
  }

  const { language, languages } = navigator;
  if (language) {
    return normalizeLocale(language);
  }

  if (Array.isArray(languages) && languages.length > 0) {
    return normalizeLocale(languages[0]);
  }

  return FALLBACK_LOCALE;
};

export const I18nProvider = ({ children }) => {
  const [locale, setLocaleState] = useState(FALLBACK_LOCALE);

  useEffect(() => {
    const stored = getStoredLocale();
    if (stored) {
      setLocaleState((current) => {
        const normalized = normalizeLocale(stored);
        return current === normalized ? current : normalized;
      });
      return;
    }

    const detected = normalizeLocale(detectBrowserLocale());
    if (detected !== FALLBACK_LOCALE) {
      setLocaleState((current) => (current === detected ? current : detected));
    }
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('lang', locale);
    }

    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(STORAGE_KEY, locale);
      } catch (error) {
        console.warn('[i18n] Unable to persist locale.', error); // eslint-disable-line no-console
      }
    }
  }, [locale]);

  const setLocale = useCallback((nextLocale) => {
    setLocaleState((current) => {
      const normalized = normalizeLocale(nextLocale);
      return current === normalized ? current : normalized;
    });
  }, []);

  const dictionary = useMemo(() => translations[locale] ?? translations[FALLBACK_LOCALE], [locale]);

  const translate = useCallback(
    (key, replacements = {}) => {
      if (!key) {
        return '';
      }

      const segments = key.split('.');
      let pointer = dictionary;
      let parent = null;
      let lastSegment = null;

      for (const segment of segments) {
        if (pointer && Object.prototype.hasOwnProperty.call(pointer, segment)) {
          parent = pointer;
          lastSegment = segment;
          pointer = pointer[segment];
        } else {
          pointer = undefined;
          break;
        }
      }

      const { count } = replacements;
      if (typeof count === 'number' && parent && lastSegment) {
        if (count !== 1) {
          const pluralKey = `${lastSegment}_plural`;
          if (Object.prototype.hasOwnProperty.call(parent, pluralKey)) {
            pointer = parent[pluralKey];
          }
        }
      }

      if (typeof pointer === 'string') {
        return pointer.replace(/\{\{\s*(\w+)\s*\}\}/g, (match, token) => {
          if (token in replacements) {
            return String(replacements[token]);
          }
          return match;
        });
      }

      if (pointer == null) {
        return key;
      }

      return pointer;
    },
    [dictionary]
  );

  const contextValue = useMemo(
    () => ({
      locale,
      setLocale,
      availableLocales: SUPPORTED_LOCALES,
      t: translate
    }),
    [locale, setLocale, translate]
  );

  return <I18nContext.Provider value={contextValue}>{children}</I18nContext.Provider>;
};

export const useI18n = () => {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used within an I18nProvider');
  }

  return context;
};
