import React, { createContext, useContext, useEffect, useState } from 'react';

export type FontScale = 'normal' | 'lg' | 'xl';

interface AccessibilityState {
  fontScale: FontScale;
  highContrast: boolean;
  highlightLinks: boolean;
  reduceMotion: boolean;
}

interface AccessibilityContextValue extends AccessibilityState {
  effectiveReduceMotion: boolean;
  setFontScale: (scale: FontScale) => void;
  toggleHighContrast: () => void;
  toggleHighlightLinks: () => void;
  toggleReduceMotion: () => void;
  resetAll: () => void;
}

const STORAGE_KEY = 'hila_levi_a11y_prefs_v1';

const DEFAULT_STATE: AccessibilityState = {
  fontScale: 'normal',
  highContrast: false,
  highlightLinks: false,
  reduceMotion: false,
};

const AccessibilityContext = createContext<AccessibilityContextValue | undefined>(undefined);

export const AccessibilityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AccessibilityState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<AccessibilityState>;
        return {
          fontScale: parsed.fontScale === 'lg' || parsed.fontScale === 'xl' ? parsed.fontScale : 'normal',
          highContrast: Boolean(parsed.highContrast),
          highlightLinks: Boolean(parsed.highlightLinks),
          reduceMotion: Boolean(parsed.reduceMotion),
        };
      }
    } catch {
      // Ignore storage access errors
    }
    return DEFAULT_STATE;
  });

  const [systemReduceMotion, setSystemReduceMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event: MediaQueryListEvent) => {
      setSystemReduceMotion(event.matches);
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('a11y-font-lg', 'a11y-font-xl', 'a11y-high-contrast', 'a11y-highlight-links', 'a11y-reduce-motion');

    if (state.fontScale === 'lg') root.classList.add('a11y-font-lg');
    if (state.fontScale === 'xl') root.classList.add('a11y-font-xl');
    if (state.highContrast) root.classList.add('a11y-high-contrast');
    if (state.highlightLinks) root.classList.add('a11y-highlight-links');
    if (state.reduceMotion) root.classList.add('a11y-reduce-motion');

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage write errors
    }
  }, [state]);

  const setFontScale = (fontScale: FontScale) => {
    setState((prev) => ({ ...prev, fontScale }));
  };

  const toggleHighContrast = () => {
    setState((prev) => ({ ...prev, highContrast: !prev.highContrast }));
  };

  const toggleHighlightLinks = () => {
    setState((prev) => ({ ...prev, highlightLinks: !prev.highlightLinks }));
  };

  const toggleReduceMotion = () => {
    setState((prev) => ({ ...prev, reduceMotion: !prev.reduceMotion }));
  };

  const resetAll = () => {
    setState(DEFAULT_STATE);
  };

  return (
    <AccessibilityContext.Provider
      value={{
        ...state,
        effectiveReduceMotion: state.reduceMotion || systemReduceMotion,
        setFontScale,
        toggleHighContrast,
        toggleHighlightLinks,
        toggleReduceMotion,
        resetAll,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
};

export function useAccessibility(): AccessibilityContextValue {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) {
    throw new Error('useAccessibility must be used within AccessibilityProvider');
  }
  return ctx;
}
