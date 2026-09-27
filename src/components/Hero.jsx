import { useTheme } from "../hooks/useTheme.js";
import { site } from "../data/site.js";
import { romanArt } from "../data/credits.js";
import Scene from "./Scene.jsx";
import { Stagger, StaggerItem } from "./Reveal.jsx";
import { Magnetic } from "./Hover.jsx";
import Badge from "./Badge.jsx";
import RomanFigure from "./RomanFigure.jsx";
import { ChevronDownIcon, DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./Icons.jsx";

function SocialLinks() {
  const links = [
    site.github && { href: site.github, label: "GitHub", Icon: GitHubIcon, external: true },
    site.linkedin && { href: site.linkedin, label: "LinkedIn", Icon: LinkedInIcon, external: true },
    site.email && { href: `mailto:${site.email}`, label: "Email", Icon: MailIcon },
  ].filter(Boolean);

  return (
    <ul className="social-links">
      {links.map(({ href, label, Icon, external }) => (
        <li key={label}>
          <a
            className="icon-btn"
            href={href}
            aria-label={external ? `${label} (opens in new tab)` : label}
            {...(external && { target: "_blank", rel: "noopener noreferrer" })}
          >
            <Icon />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Hero({ direction }) {
  const { roman } = useTheme();

  return (
    <Scene id="top" className="hero" direction={direction} aria-labelledby="hero-title">
      <div className="container hero-grid">
        <Stagger className="hero-copy" gap={0.12} delay={0.15} once>
          <StaggerItem as="p" className="eyebrow">
            {roman ? "SALVE — WELCOME, I AM" : "Hi, my name is"}
          </StaggerItem>
          <StaggerItem as="h1" id="hero-title">
            {site.name}
          </StaggerItem>
          <StaggerItem as="p" className="hero-role">
            {site.role}
          </StaggerItem>
          <StaggerItem as="p" className="hero-intro">
            I'm a software development student in Auckland who likes turning ideas into working apps, from campus
            tools and recipe sites to a 2D roguelike. I'm looking for internships and junior roles where I can keep
            learning.
          </StaggerItem>
          <StaggerItem className="hero-actions">
            <Magnetic className="btn btn-solid" href="#projects">
              View my work
            </Magnetic>
            <Magnetic className="btn btn-outline" href="#contact">
              Get in touch
            </Magnetic>
            {site.cv && (
              <a className="btn btn-text" href={site.cv} target="_blank" rel="noopener noreferrer">
                Resume <DownloadIcon size={18} />
              </a>
            )}
          </StaggerItem>
          <StaggerItem>
            <SocialLinks />
          </StaggerItem>
        </Stagger>
        <div className="hero-badge">
          <Badge />
        </div>
      </div>

      <RomanFigure art={romanArt.colosseum} width={582} className="hero-figure" />

      <a className="scroll-hint" href="#projects">
        <span>{roman ? "DESCENDE — SCROLL" : "Scroll to explore"}</span>
        <ChevronDownIcon />
      </a>
    </Scene>
  );
}
