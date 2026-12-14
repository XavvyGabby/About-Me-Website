import { createContext, createElement, useCallback, useContext, useEffect, useMemo, useState } from "react";

// Keep the key and attribute names in sync with the inline script in index.html.
const STORAGE_KEY = "xs-theme";

// Default is Cyber dark for first-time visitors (deliberately ignores prefers-color-scheme).
// ponytail: Roman is forced off until it's rebuilt on the Cyber layout; restore `saved.roman === true` then.
function readStoredTheme() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    return { dark: saved.dark !== false, roman: false };
  } catch {
    return { dark: true, roman: false };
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

  const setDark = useCallback((dark) => setTheme((t) => ({ ...t, dark })), []);
  const toggleRoman = useCallback(() => setTheme((t) => ({ ...t, roman: !t.roman })), []);

  const value = useMemo(() => ({ ...theme, setDark, toggleRoman }), [theme, setDark, toggleRoman]);
  return createElement(ThemeContext.Provider, { value }, children);
}

export function useTheme() {
  return useContext(ThemeContext);
}
