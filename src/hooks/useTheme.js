import { createContext, createElement, useCallback, useContext, useEffect, useMemo, useState } from "react";

// Keep the key and attribute names in sync with the inline script in index.html.
const STORAGE_KEY = "xs-theme";

// Default is Cyber dark for first-time visitors (deliberately ignores prefers-color-scheme).
function readStoredTheme() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    return { dark: saved.dark !== false };
  } catch {
    return { dark: true };
  }
}

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(readStoredTheme);

  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute("data-mode", theme.dark ? "dark" : "light");
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(theme));
    } catch {
      // Storage unavailable (private mode, blocked): the theme just won't persist.
    }
  }, [theme]);

  const setDark = useCallback((dark) => setTheme((t) => ({ ...t, dark })), []);

  const value = useMemo(() => ({ ...theme, setDark }), [theme, setDark]);
  return createElement(ThemeContext.Provider, { value }, children);
}

export function useTheme() {
  return useContext(ThemeContext);
}
