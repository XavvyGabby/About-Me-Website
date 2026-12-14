import { skills } from "../data/skills.js";
import { site } from "../data/site.js";
import { romanArt } from "../data/credits.js";
import Scene from "./Scene.jsx";
import { Stagger, StaggerItem } from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import RomanFigure from "./RomanFigure.jsx";
import { BriefcaseIcon, GradCapIcon, MapPinIcon } from "./Icons.jsx";

const caesarCaption = (
  <>
    <em>Julius Caesar</em> by Andrea di Pietro di Marco Ferrucci, ca. 1512–14. <em lang="la">Veni, vidi, vici</em> — I
    came, I saw, I coded.
  </>
);

function Skills() {
  return (
    <section id="skills" className="skills" aria-labelledby="skills-title">
      <SectionHeading id="skills-title" number={2} kicker="Stack" title="Skills" latin="Artes" />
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
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <SectionHeading id="about-title" number={3} kicker="Profile" title="About" latin="De me" />
      <div className="about-grid">
        <div className="about-text">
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
            When I'm not coding I'm biking, gaming, watching Formula 1, or reading about the history of Rome — which is
            where this site's Roman theme comes from.
          </p>
        </div>
        <aside className="about-side">
          <RomanFigure art={romanArt.caesar} width={250} caption={caesarCaption} className="caesar-figure" />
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
