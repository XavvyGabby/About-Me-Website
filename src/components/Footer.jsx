import { site } from "../data/site.js";
import Logo from "./Logo.jsx";

const ext = { target: "_blank", rel: "noopener noreferrer" };

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <Logo variant="outline" className="footer-mark" />
        <div className="footer-row">
          <p>
            Designed &amp; built by {site.name} · © {site.year}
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
      </div>
    </footer>
  );
}
