import { useTheme } from "../hooks/useTheme.js";
import { site } from "../data/site.js";
import Logo from "./Logo.jsx";
import { MoonIcon, SunIcon } from "./Icons.jsx";

// Top rule of the page: logo, volume line, the DARK / LIGHT switch, then the ticker strip.
export default function Masthead() {
  const { dark, setDark } = useTheme();
  return (
    <header className="masthead container">
      <div className="masthead-row">
        <a className="masthead-logo" href="#top" aria-label={`${site.name}, back to top`}>
          <Logo />
        </a>
        <span className="masthead-vol">
          <span className="vol-long">Portfolio — </span>Vol. 02 — {site.year}
        </span>
        {/* Phones get one icon button instead of the two-part switch. */}
        <button
          type="button"
          className="mode-toggle"
          aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
          onClick={() => setDark(!dark)}
        >
          {dark ? <MoonIcon /> : <SunIcon />}
        </button>
        <div className="mode-switch" role="group" aria-label="Colour mode">
          <button type="button" aria-pressed={dark} onClick={() => setDark(true)}>
            Dark
          </button>
          <button type="button" aria-pressed={!dark} onClick={() => setDark(false)}>
            Light
          </button>
        </div>
      </div>
      <p className="ticker">
        36.8485° S, 174.7633° E <span aria-hidden="true">■</span> {site.location}{" "}
        <span aria-hidden="true">■</span> Open to internships &amp; junior roles <span aria-hidden="true">■</span> ID:
        {site.initials}-{site.year}
      </p>
    </header>
  );
}
