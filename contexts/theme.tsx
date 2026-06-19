import { createContext, useContext, useMemo, useState } from 'react';
import type { PropsWithChildren } from 'react';
import type { ColorSchemeName } from 'react-native';

export type ThemeMode = 'light' | 'dark';

type ThemeContextValue = {
  themeMode: ThemeMode;
  colorScheme: NonNullable<ColorSchemeName>;
  setThemeMode: (mode: ThemeMode) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function AppThemeProvider({ children }: PropsWithChildren) {
  const [themeMode, setThemeMode] = useState<ThemeMode>('light');

  const colorScheme = themeMode;

  const value = useMemo(() => ({
    themeMode,
    colorScheme,
    setThemeMode
  }), [themeMode, colorScheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useAppTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useAppTheme doit etre utilise dans AppThemeProvider');
  }
  return context;
}

export function useResolvedColorScheme() {
  return useAppTheme().colorScheme;
}
