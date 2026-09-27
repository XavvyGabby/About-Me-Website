import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { useTheme } from "../hooks/useTheme.js";
import { projects } from "../data/projects.js";
import { romanArt } from "../data/credits.js";
import Scene from "./Scene.jsx";
import { SlideIn } from "./Reveal.jsx";
import { Tilt } from "./Hover.jsx";
import SectionHeading from "./SectionHeading.jsx";
import RomanFigure from "./RomanFigure.jsx";
import { ExternalIcon } from "./Icons.jsx";

function PlaceholderCard({ featured }) {
  const { roman } = useTheme();
  return (
    <article className={`project-card is-placeholder${featured ? " is-featured" : ""}`}>
      <div className="project-shot" aria-hidden="true" />
      <div className="project-body">
        <p className="coming-soon">{roman ? "MOX — COMING SOON" : "Coming soon"}</p>
        <p className="project-text">A new project is on its way.</p>
      </div>
    </article>
  );
}

// Screenshot, or a muted looping clip (with the screenshot as its poster).
// Featured clips autoplay while on screen; grid clips play while the card is hovered or focused
// (`playing`). With reduced motion nothing autoplays and the clip gets native controls instead.
function ProjectMedia({ project, featured, playing }) {
  const { title, image, video, screens = [], portrait } = project;
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduceMotion = useReducedMotion();
  const shouldPlay = !reduceMotion && (featured ? inView : playing);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduceMotion) return;
    if (shouldPlay) {
      el.play().catch(() => {}); // autoplay can be refused; the poster stays visible
    } else {
      el.pause();
      if (!featured) el.currentTime = 0;
    }
  }, [shouldPlay, featured, reduceMotion]);

  if (video) {
    return (
      <div className={`project-shot${portrait ? " is-portrait" : ""}`}>
        <video
          ref={ref}
          src={video}
          poster={image || undefined}
          muted
          loop
          playsInline
          // Nothing downloads until the clip first plays (on scroll-in or hover); the poster shows until then.
          preload="none"
          controls={reduceMotion}
          aria-label={`Clip of ${title}`}
        />
        {!featured && !reduceMotion && (
          <span className="clip-badge" aria-hidden="true">
            ▶ Hover to play
          </span>
        )}
      </div>
    );
  }

  // Phone apps: portrait screenshots side by side inside the landscape frame.
  if (screens.length > 0) {
    return (
      <div className="project-shot">
        <div className="phone-row">
          {screens.slice(0, 3).map((src, i) => (
            <img key={src} src={src} alt={`${title} screen ${i + 1}`} loading="lazy" decoding="async" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="project-shot">
      {image ? (
        <img src={image} alt={`Screenshot of ${title}`} loading="lazy" decoding="async" />
      ) : (
        <span className="shot-empty">Screenshot coming soon</span>
      )}
    </div>
  );
}

function ProjectCard({ project, featured }) {
  const [playing, setPlaying] = useState(false);

  if (project.placeholder) return <PlaceholderCard featured={featured} />;

  const { title, summary, description, tech = [], code, live, group } = project;
  return (
    <article
      className={`project-card card${featured ? " is-featured" : ""}`}
      onPointerEnter={() => setPlaying(true)}
      onPointerLeave={() => setPlaying(false)}
      onFocus={() => setPlaying(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setPlaying(false)}
    >
      <ProjectMedia project={project} featured={featured} playing={playing} />
      <div className="project-body">
        <div className="project-title-row">
          <h3>{title}</h3>
          {group && <span className="project-badge">Group Project</span>}
        </div>
        <p className="project-text">{featured ? description ?? summary : summary}</p>
        <ul className="tags" aria-label="Built with">
          {tech.map((t) => (
            <li key={t} className="tag">
              {t}
            </li>
          ))}
        </ul>
        {(code || live) && (
          <div className="project-links">
            {code && (
              <a href={code} target="_blank" rel="noopener noreferrer" aria-label={`Code for ${title} (opens in new tab)`}>
                Code <ExternalIcon />
              </a>
            )}
            {live && (
              <a href={live} target="_blank" rel="noopener noreferrer" aria-label={`Live demo of ${title} (opens in new tab)`}>
                Live demo <ExternalIcon />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export default function Projects({ direction }) {
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => p !== featured);

  return (
    <Scene id="projects" className="section" direction={direction} aria-labelledby="projects-title">
      <div className="container">
        <RomanFigure art={romanArt.pontDuGard} width={592} className="banner-figure" />
        <SectionHeading id="projects-title" number={1} title="Projects" latin="Opera" />
        {/* Layers, outer to inner: slide-in, mouse tilt, then the card itself (CSS hover lift).
            Each owns its own transform, so they don't override each other. */}
        {featured && (
          <SlideIn className="card-layer">
            <Tilt max={3} className="card-layer">
              <ProjectCard project={featured} featured />
            </Tilt>
          </SlideIn>
        )}
        {rest.length > 0 && (
          <div className="project-grid">
            {rest.map((p, i) => (
              <SlideIn key={p.id} className="card-layer" delay={(i % 2) * 0.12}>
                <Tilt className="card-layer">
                  <ProjectCard project={p} />
                </Tilt>
              </SlideIn>
            ))}
          </div>
        )}
      </div>
    </Scene>
  );
}
