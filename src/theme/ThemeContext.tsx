import React, { createContext, useContext, useState, useMemo } from 'react';
import { Colors, Spacing } from './Variables';

interface Theme {
  colors: typeof Colors;
  spacing: typeof Spacing;
  // Add other theme properties here
}

interface ThemeContextProps {
  theme: Theme;
  setTheme: React.Dispatch<React.SetStateAction<Theme>>;
  colors: typeof Colors;
  spacing: typeof Spacing;
}

const ThemeContext = createContext<ThemeContextProps>({
  theme: { colors: Colors, spacing: Spacing } as Theme,
  setTheme: () => {},
  colors: Colors,
  spacing: Spacing,
});

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>({ colors: Colors, spacing: Spacing });

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      colors: theme.colors,
      spacing: theme.spacing,
    }),
    [theme, setTheme]
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};