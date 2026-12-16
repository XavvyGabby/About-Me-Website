import { lazy, Suspense, useRef, useState } from "react";
import { motion, useInView, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useTheme } from "../hooks/useTheme.js";
import { experience } from "../data/experience.js";
import Scene from "./Scene.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { Stagger, StaggerItem } from "./Reveal.jsx";
import Todo from "./Todo.jsx";
import { Fallback3D, useCan3D } from "./three-support.jsx";

const Galea = lazy(() => import("./Galea.jsx"));

// { month: "Aug", year: 2024 } + { month: "Sep", year: 2024 } -> "Aug — Sep 2024"
const part = (d, withYear) => [d.month, withYear && d.year].filter(Boolean).join(" ");
function formatPeriod(from, to) {
  if (!to) return `${part(from, true)} — Present`;
  if (from.year === to.year && from.month && to.month) return `${part(from, false)} — ${part(to, true)}`;
  return `${part(from, true)} — ${part(to, true)}`;
}

// Desktop only: a wireframe galea (Roman helmet) that turns as the timeline scrolls.
function GaleaPanel({ progress, dark }) {
  const ref = useRef(null);
  const readout = useRef(null);
  const inView = useInView(ref, { margin: "200px 0px" });
  return (
    <aside ref={ref} className="galea-panel" aria-hidden="true">
      <span className="galea-tag">Obj // Galea</span>
      <span className="galea-tag galea-rot" ref={readout}>
        Rot Y −30°
      </span>
      <div className="galea-canvas">
        <Fallback3D>
          <Suspense fallback={null}>
            <Galea progress={progress} dark={dark} active={inView} readout={readout} />
          </Suspense>
        </Fallback3D>
      </div>
      <div className="galea-years">
        <span>2023</span>
        <span>2024</span>
        <span>2025</span>
        <span>2026</span>
      </div>
      <div className="galea-bar">
        <motion.span style={{ scaleX: progress }} />
      </div>
    </aside>
  );
}

export default function Experience({ direction }) {
  const { dark } = useTheme();
  const can3D = useCan3D();
  const reduceMotion = useReducedMotion();
  const timelineRef = useRef(null);
  // The gold line draws from the first entry to the last as the timeline scrolls through the view.
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start 85%", "end 55%"] });

  // Each dot lights up once the line's tip passes it (dot centre = 12px into its entry).
  const [reached, setReached] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const ol = timelineRef.current;
    if (!ol) return;
    const items = ol.querySelectorAll(".timeline-item");
    setReached([...items].filter((li) => (li.offsetTop + 12) / ol.offsetHeight <= progress).length);
  });
  const lit = reduceMotion ? experience.length : reached;

  return (
    <Scene id="experience" className="section" direction={direction} aria-labelledby="experience-title">
      <div className="container">
        <SectionHeading id="experience-title" number={4} kicker="Timeline" title="Experience" />
        <div className="experience-layout">
          <Stagger as="ol" ref={timelineRef} className="timeline" gap={0.12}>
            <motion.span
              className="timeline-line"
              aria-hidden="true"
              style={{ scaleY: reduceMotion ? 1 : scrollYProgress }}
            />
            {experience.map((item, i) => (
              <StaggerItem
                as="li"
                key={`${item.role}-${item.from.year}`}
                className={`timeline-item${i < lit ? " is-reached" : ""}`}
              >
                <p className="timeline-date">{formatPeriod(item.from, item.to)}</p>
                <h3>
                  {item.role}
                  <span className="timeline-org"> · {item.org || <Todo>provider</Todo>}</span>
                </h3>
                <p>{item.description || <Todo>one line on what this covers</Todo>}</p>
              </StaggerItem>
            ))}
          </Stagger>
          {can3D && <GaleaPanel progress={scrollYProgress} dark={dark} />}
        </div>
      </div>
    </Scene>
  );
}
