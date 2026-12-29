import { useEffect, useState } from "react";
import ThemeContext, { type Theme } from "./ThemeContext";

interface ThemeProviderProps {
  children: React.ReactNode;
}

const THEME_KEY = "theme";

function getDefaultTheme(): Theme {
  return (localStorage.getItem(THEME_KEY) || "light") as Theme;
}

function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(getDefaultTheme());

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  const toggle = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export default ThemeProvider;
