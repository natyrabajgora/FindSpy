import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { Language, StringKey, strings } from "../i18n/strings";

const STORAGE_KEY = "findspy.language";

type LanguageContextType = {
  language: Language;
  ready: boolean;
  toggleLanguage: () => void;
  t: (key: StringKey, values?: Record<string, string | number>) => string;
};

const LanguageContext = createContext<LanguageContextType | null>(null);

function phoneLanguage(): Language {
  const locale = Intl.DateTimeFormat().resolvedOptions().locale;
  return locale.toLowerCase().startsWith("sq") ? "sq" : "en";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .catch(() => null)
      .then((saved) => {
        setLanguage(saved === "sq" || saved === "en" ? saved : phoneLanguage());
        setReady(true);
      });
  }, []);

  const toggleLanguage = useCallback(() => {
    const next = language === "sq" ? "en" : "sq";
    setLanguage(next);
    AsyncStorage.setItem(STORAGE_KEY, next).catch(() => {
      // Gjuha vlen per kete here edhe nese nuk rujtet.
    });
  }, [language]);

  const t = useCallback<LanguageContextType["t"]>(
    (key, values) =>
      Object.entries(values ?? {}).reduce(
        (text, [name, value]) => text.replace(`{${name}}`, String(value)),
        strings[key][language] as string,
      ),
    [language],
  );

  return (
    <LanguageContext.Provider value={{ language, ready, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage must be used inside LanguageProvider");
  return value;
}
