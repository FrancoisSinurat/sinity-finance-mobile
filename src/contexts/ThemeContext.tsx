import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import { getPersistedItem, setPersistedItem } from '@/lib/persisted-storage';

export type Theme = 'light' | 'dark';
export type ColorTheme = 'pink' | 'sky' | 'indigo' | 'green';

type ThemeContextType = {
  theme: Theme;
  colorTheme: ColorTheme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
  setColorTheme: (color: ColorTheme) => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const systemScheme = useColorScheme();
  const [theme, setThemeState] = useState<Theme>(() => {
    const saved = getPersistedItem('theme') as Theme | null;
    return saved ?? (systemScheme === 'dark' ? 'dark' : 'light');
  });
  const [colorTheme, setColorThemeState] = useState<ColorTheme>(() => {
    const saved = getPersistedItem('colorTheme') as ColorTheme | null;
    return saved ?? 'pink';
  });

  useEffect(() => {
    if (!getPersistedItem('theme')) {
      setThemeState(systemScheme === 'dark' ? 'dark' : 'light');
    }
  }, [systemScheme]);

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    setPersistedItem('theme', newTheme);
  };

  const setColorTheme = (color: ColorTheme) => {
    setColorThemeState(color);
    setPersistedItem('colorTheme', color);
  };

  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  return (
    <ThemeContext.Provider
      value={{ theme, colorTheme, toggleTheme, setTheme, setColorTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
