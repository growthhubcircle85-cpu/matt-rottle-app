import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Theme, ThemeConfig } from '../styles/theme';
import { lightTheme, darkTheme } from '../styles/theme';

interface ThemeState {
  theme: Theme;
  themeConfig: ThemeConfig;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

export const useTheme = create<ThemeState>()(
  persist(
    (set) => ({
      theme: 'light',
      themeConfig: lightTheme,
      toggleTheme: () => {
        set((state) => {
          const newTheme = state.theme === 'light' ? 'dark' : 'light';
          return {
            theme: newTheme,
            themeConfig: newTheme === 'light' ? lightTheme : darkTheme,
          };
        });
      },
      setTheme: (theme: Theme) => {
        set({
          theme,
          themeConfig: theme === 'light' ? lightTheme : darkTheme,
        });
      },
    }),
    {
      name: 'matt-rottle-theme',
    }
  )
);
