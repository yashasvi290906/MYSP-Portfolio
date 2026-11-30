'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'dark' | 'light';

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
  reducedMotion: boolean;
  osReducedMotion: boolean;
  toggleReducedMotion: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('dark');
  const [manualRM, setManualRM] = useState(false);
  const [osRM, setOsRM] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('mysp-theme');
      if (saved === 'light' || saved === 'dark') {
        setTheme(saved);
        document.documentElement.setAttribute('data-theme', saved);
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
      }
    } catch {
      document.documentElement.setAttribute('data-theme', 'dark');
    }

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setOsRM(mq.matches);
    const handler = (e: MediaQueryListEvent) => setOsRM(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const reducedMotion = manualRM || osRM;

  useEffect(() => {
    document.body.classList.toggle('rm', reducedMotion);
  }, [reducedMotion]);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next: Theme = prev === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem('mysp-theme', next);
      } catch {
        // ignore storage restrictions
      }
      return next;
    });
  };

  const toggleReducedMotion = () => setManualRM((v) => !v);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
        reducedMotion,
        osReducedMotion: osRM,
        toggleReducedMotion,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
