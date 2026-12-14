import { MotionConfig } from "motion/react";
import { useScrollDirection } from "./hooks/useScrollDirection.js";
import Masthead from "./components/Masthead.jsx";
import RomanOnly from "./components/RomanOnly.jsx";
import Meander from "./components/Meander.jsx";
import Hero from "./components/Hero.jsx";
import Projects from "./components/Projects.jsx";
import SkillsAbout from "./components/SkillsAbout.jsx";
import Experience from "./components/Experience.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import BackToTop from "./components/BackToTop.jsx";

export default function App() {
  const direction = useScrollDirection();

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <div className="page">
        <RomanOnly className="meander-top">
          <Meander />
        </RomanOnly>
        <Masthead />
        <main id="main">
          <Hero direction={direction} />
          <Projects direction={direction} />
          <SkillsAbout direction={direction} />
          <Experience direction={direction} />
          <Contact direction={direction} />
        </main>
        <Footer />
      </div>

      <BackToTop />
    </MotionConfig>
  );
}
