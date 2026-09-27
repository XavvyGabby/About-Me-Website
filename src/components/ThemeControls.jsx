import { useTheme } from "../hooks/useTheme.js";
import { LaurelIcon, MoonIcon, SunIcon } from "./Icons.jsx";

// Floating pill, top-right. The two toggles are independent (4 theme combinations).
export default function ThemeControls() {
  const { dark, roman, toggleDark, toggleRoman } = useTheme();
  return (
    <div className="theme-controls" role="group" aria-label="Theme">
      <button
        type="button"
        className="theme-btn"
        onClick={toggleDark}
        aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      >
        {dark ? <SunIcon /> : <MoonIcon />}
      </button>
      <button type="button" className="theme-btn roman-btn" onClick={toggleRoman} aria-pressed={roman}>
        <LaurelIcon />
        <span>Roman</span>
      </button>
    </div>
  );
}
