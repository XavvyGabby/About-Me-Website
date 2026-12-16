import { site } from "../data/site.js";
import Scene from "./Scene.jsx";
import { Stagger, StaggerItem } from "./Reveal.jsx";
import Scramble from "./Scramble.jsx";
import { Magnetic } from "./Hover.jsx";
import Badge from "./Badge.jsx";

const ext = { target: "_blank", rel: "noopener noreferrer" };

export default function Hero({ direction }) {
  const [first, middle, last] = site.name.split(" ");
  const links = [
    site.github && { href: site.github, label: "GitHub", external: true },
    site.linkedin && { href: site.linkedin, label: "LinkedIn", external: true },
    site.email && { href: `mailto:${site.email}`, label: "Email" },
  ].filter(Boolean);

  return (
    <Scene id="top" className="hero" direction={direction} aria-labelledby="hero-title">
      <div className="container">
        <div className="hero-marks" aria-hidden="true">
          <span>+</span>
          <span>+</span>
        </div>
        <div className="hero-grid">
          <Stagger className="hero-copy" gap={0.12} delay={0.15} once>
            <StaggerItem as="p" className="hero-eyebrow">
              Hi, my name is — Software dev student — AKL
            </StaggerItem>
            {/* Trailing spaces keep the words apart for screen readers; each line is display: block. */}
            <h1 id="hero-title" className="hero-name">
              <StaggerItem as="span" className="name-1"><Scramble text={first} once duration={900} /> </StaggerItem>
              <StaggerItem as="span" className="name-2"><Scramble text={middle} once duration={900} /> </StaggerItem>
              <StaggerItem as="span" className="name-3"><Scramble text={last} once duration={900} /></StaggerItem>
            </h1>
          </Stagger>
          <div className="hero-badge">
            <Badge />
          </div>
        </div>

        <Stagger className="hero-strip" gap={0.1} delay={0.5} once>
          <StaggerItem className="strip-cell">
            <p className="kicker">■ Role</p>
            <p className="hero-role">{site.role}</p>
            {/* Phones only: the ticker that says this is hidden there. */}
            <p className="hero-status">
              <span aria-hidden="true">■</span> Open to internships &amp; junior roles
            </p>
          </StaggerItem>
          <StaggerItem className="strip-cell strip-intro">
            <p className="kicker">■ Intro</p>
            <p className="hero-quote">“Turning ideas into working apps.”</p>
            <p className="hero-intro">
              I'm a software development student in Auckland who likes turning ideas into working apps, from campus
              tools and recipe sites to a 2D action game. I'm looking for internships and junior roles where I can keep
              learning.
            </p>
          </StaggerItem>
          <StaggerItem className="strip-cell strip-contact">
            <p className="kicker">■ Contact</p>
            <Magnetic className="btn btn-solid" href="#projects" strength={0.15}>
              View my work <span aria-hidden="true">↘</span>
            </Magnetic>
            <Magnetic className="btn btn-outline hero-touch" href="#contact" strength={0.15}>
              Get in touch <span aria-hidden="true">→</span>
            </Magnetic>
            {site.cv && (
              <a className="btn btn-outline" href={site.cv} {...ext}>
                Resume <span aria-hidden="true">↓</span>
              </a>
            )}
            <ul className="hero-links">
              {links.map(({ href, label, external }) => (
                <li key={label}>
                  <a href={href} {...(external && ext)} aria-label={external ? `${label} (opens in new tab)` : undefined}>
                    {label}↗
                  </a>
                </li>
              ))}
            </ul>
          </StaggerItem>
        </Stagger>
      </div>
    </Scene>
  );
}
