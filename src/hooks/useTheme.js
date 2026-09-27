import { createContext, createElement, useCallback, useContext, useEffect, useMemo, useState } from "react";

// Keep the key and attribute names in sync with the inline script in index.html.
const STORAGE_KEY = "xs-theme";

// Default is plain Light for first-time visitors (deliberately ignores prefers-color-scheme).
function readStoredTheme() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    return { dark: saved.dark === true, roman: saved.roman === true };
  } catch {
    return { dark: false, roman: false };
  }
}

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(readStoredTheme);

  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute("data-mode", theme.dark ? "dark" : "light");
    html.setAttribute("data-roman", theme.roman ? "true" : "false");
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(theme));
    } catch {
      // Storage unavailable (private mode, blocked): the theme just won't persist.
    }
  }, [theme]);

  const toggleDark = useCallback(() => setTheme((t) => ({ ...t, dark: !t.dark })), []);
  const toggleRoman = useCallback(() => setTheme((t) => ({ ...t, roman: !t.roman })), []);

  const value = useMemo(() => ({ ...theme, toggleDark, toggleRoman }), [theme, toggleDark, toggleRoman]);
  return createElement(ThemeContext.Provider, { value }, children);
}

export function useTheme() {
  return useContext(ThemeContext);
}
