import React, { createContext, useContext, useState, useEffect } from 'react';

export type Lang = 'id' | 'en';

interface AppContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  isDark: boolean;
  toggleTheme: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = localStorage.getItem('wldn_theme');
    return saved ? saved === 'dark' : true;
  });

  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem('wldn_lang');
    return saved === 'en' ? 'en' : 'id';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('wldn_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('wldn_theme', 'light');
    }
  }, [isDark]);

  useEffect(() => {
    localStorage.setItem('wldn_lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <AppContext.Provider value={{ lang, setLang, isDark, toggleTheme }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextValue => {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return ctx;
};
