import { lazy, Suspense, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { skills } from "../data/skills.js";
import { useTheme } from "../hooks/useTheme.js";
import { site } from "../data/site.js";
import { PHONE, useMedia } from "../hooks/useMedia.js";
import Scene from "./Scene.jsx";
import { Stagger, StaggerItem } from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { BriefcaseIcon, GradCapIcon, MapPinIcon } from "./Icons.jsx";
import { Fallback3D, hasWebGL, useCan3D } from "./three-support.jsx";

const Globe = lazy(() => import("./Globe.jsx"));

// Wireframe globe above the info card. Spins and drags on desktop; on phones and tablets it turns
// once when it scrolls into view, then rests; still with reduced motion; left out without WebGL.
function GlobePanel() {
  const { dark } = useTheme();
  const interactive = useCan3D();
  const phone = useMedia(PHONE);
  const reduceMotion = useReducedMotion();
  const [webgl] = useState(hasWebGL); // checked up front so the panel (and its ref) exists on first render
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, margin: "200px 0px" }); // mount once, then keep it
  const inView = useInView(ref, { margin: "200px 0px" });
  if (!webgl) return null;
  return (
    <div ref={ref} className="globe-panel" aria-hidden="true">
      <span className="globe-tag">{interactive ? "Drag to rotate" : "Auckland, NZ"}</span>
      <span className="globe-tag globe-akl">
        <b>AKL</b> 36.8485° S · 174.7633° E
      </span>
      <Fallback3D>
        <Suspense fallback={null}>
          {seen && <Globe dark={dark} interactive={interactive} spin={phone && !reduceMotion} active={inView} />}
        </Suspense>
      </Fallback3D>
    </div>
  );
}

function Skills() {
  return (
    <section id="skills" className="skills" aria-labelledby="skills-title">
      <SectionHeading id="skills-title" number={2} kicker="Stack" title="Skills" />
      <Stagger className="skills-grid" gap={0.03}>
        {skills.map(({ group, items, learning }) => (
          <div key={group} className="skill-group">
            <h3>{group}</h3>
            <ul className="tags">
              {items.map((item) => (
                <StaggerItem as="li" key={item} className={`tag${learning ? " tag-learning" : ""}`}>
                  {item}
                </StaggerItem>
              ))}
            </ul>
          </div>
        ))}
      </Stagger>
    </section>
  );
}

function About() {
  const { diploma } = site;
  const [more, setMore] = useState(false); // phones show the first paragraph until "Read more"
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <SectionHeading id="about-title" number={3} kicker="Profile" title="About" />
      <div className="about-grid">
        <div className={`about-text${more ? " is-open" : ""}`}>
          <p>
            My coding story started in 2022 with an IT major in senior high back in the Philippines. It really clicked
            after I moved to New Zealand: for a Digital Technology project on an issue at my school, I built my first
            website,{" "}
            <a href="https://github.com/XavvyGabby/DTE-CuttingClasses" target="_blank" rel="noopener noreferrer">
              DTE-Cutting Classes
            </a>
            , using nothing but HTML and CSS. It was a case study on students skipping class and what it does to their
            grades.
          </p>
          <p>
            What I enjoy most is game development. In my spare time I plan and sketch out ideas for games I want to
            build. My goal is to work as a software developer while making games on the side, adding them to this
            portfolio as I go. Project Slayer is the first of them.
          </p>
          <p>
            When I'm not coding I'm biking, gaming, watching Formula 1, or reading about the history of Rome.
          </p>
          {!more && (
            <button type="button" className="about-more" onClick={() => setMore(true)}>
              Read more <span aria-hidden="true">↓</span>
            </button>
          )}
        </div>
        <aside className="about-side">
          <GlobePanel />
          <ul className="info-card card">
            <li>
              <MapPinIcon />
              <span>{site.location}</span>
            </li>
            <li>
              <GradCapIcon />
              <span>
                {diploma.title}, {diploma.provider}
              </span>
            </li>
            <li>
              <BriefcaseIcon />
              <span>Open to internships &amp; junior roles</span>
            </li>
          </ul>
        </aside>
      </div>
    </section>
  );
}

// Skills and About animate together as one scene.
export default function SkillsAbout({ direction }) {
  return (
    <Scene as="div" className="section container skills-about" direction={direction}>
      <Skills />
      <About />
    </Scene>
  );
}
