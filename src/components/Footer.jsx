import { Fragment } from "react";
import { useTheme } from "../hooks/useTheme.js";
import { site } from "../data/site.js";
import { credits } from "../data/credits.js";
import { toRoman } from "../utils/roman.js";
import RomanOnly from "./RomanOnly.jsx";
import Meander from "./Meander.jsx";
import Logo from "./Logo.jsx";

const ext = { target: "_blank", rel: "noopener noreferrer" };

export default function Footer() {
  const { roman } = useTheme();

  return (
    <footer className="footer">
      <RomanOnly>
        <Meander />
      </RomanOnly>
      <div className="container footer-inner">
        <RomanOnly as="p" className="motto">
          <em lang="la">"Roma non uno die aedificata est"</em> — and neither was this site.
        </RomanOnly>

        <Logo variant="outline" className="footer-mark" />
        <div className="footer-row">
          <p>
            Designed &amp; built by {site.name} · © {roman ? toRoman(site.year) : site.year}
          </p>
          <ul className="footer-links">
            {site.github && (
              <li>
                <a href={site.github} {...ext}>
                  GitHub
                </a>
              </li>
            )}
            {site.linkedin && (
              <li>
                <a href={site.linkedin} {...ext}>
                  LinkedIn
                </a>
              </li>
            )}
            <li>
              <a href={site.repo} {...ext}>
                View source ↗
              </a>
            </li>
          </ul>
        </div>

        <p className="credits">
          3D helmet:{" "}
          <a href="https://sketchfab.com/3d-models/roman-helmet-99e1cefeab6c4c6d8131af6a3060dbe9" {...ext}>
            “Roman Helmet”
          </a>{" "}
          by{" "}
          <a href="https://sketchfab.com/vojtechrucker" {...ext}>
            vojtechrucker
          </a>
          ,{" "}
          <a href="https://creativecommons.org/licenses/by/4.0/" {...ext}>
            CC BY 4.0
          </a>
          {" "}
          (simplified and drawn as line art). Map data: Natural Earth.
        </p>

        {/* Credits are for the Roman theme's photos, so they only show with it. */}
        <RomanOnly as="p" className="credits">
          Image credits:{" "}
          {credits.map((c, i) => (
            <Fragment key={c.label}>
              {i > 0 && " · "}
              <a href={c.source} {...ext}>
                {c.label}
              </a>{" "}
              — {c.author},{" "}
              <a href={c.licence.url} {...ext}>
                {c.licence.name}
              </a>
              {c.edited && " (background removed)"}
            </Fragment>
          ))}
          . Edited photos are shared under{" "}
          <a href="https://creativecommons.org/licenses/by-sa/4.0/" {...ext}>
            CC BY-SA 4.0
          </a>
          .
        </RomanOnly>
      </div>
    </footer>
  );
}
