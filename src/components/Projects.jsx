import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { projects } from "../data/projects.js";
import { romanArt } from "../data/credits.js";
import Scene from "./Scene.jsx";
import { Stagger, StaggerItem } from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import RomanFigure from "./RomanFigure.jsx";
import Scramble from "./Scramble.jsx";

const ext = { target: "_blank", rel: "noopener noreferrer" };
const pad = (n) => String(n).padStart(2, "0");

// Muted looping clip that plays while on screen. With reduced motion it gets native controls instead.
function Clip({ shot, title }) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduceMotion) return;
    if (inView) el.play().catch(() => {}); // autoplay can be refused; the poster stays visible
    else el.pause();
  }, [inView, reduceMotion]);

  return (
    <video
      ref={ref}
      src={shot.video}
      poster={shot.src}
      muted
      loop
      playsInline
      preload="none" // nothing downloads until it first plays
      controls={reduceMotion}
      aria-label={`${title}: ${shot.alt}`}
    />
  );
}

function CaseMedia({ project, num }) {
  const { title, shots = [], screens = [] } = project;
  const [active, setActive] = useState(0);

  if (screens.length > 0) {
    return (
      <figure className="case-media">
        <div className="case-phones">
          {screens.slice(0, 3).map((s) => (
            <img key={s.src} src={s.src} alt={`${title}: ${s.alt}`} loading="lazy" decoding="async" />
          ))}
        </div>
        <figcaption>
          Fig. {num} — {screens.map((s) => s.alt).join(", ")}
        </figcaption>
      </figure>
    );
  }

  if (shots.length === 0) {
    return (
      <figure className="case-media">
        <div className="case-empty">Screenshots added when the site is finished</div>
      </figure>
    );
  }

  const shot = shots[active];
  return (
    <figure className="case-media">
      <div className="case-shot">
        {shot.video ? (
          <Clip shot={shot} title={title} />
        ) : (
          <img src={shot.src} alt={`${title}: ${shot.alt}`} loading="lazy" decoding="async" />
        )}
      </div>
      {shots.length > 1 && (
        <div className="case-thumbs" role="group" aria-label={`${title} screenshots`}>
          {shots.map((s, i) => (
            <button
              key={s.alt}
              type="button"
              aria-pressed={i === active}
              aria-label={`Show ${s.alt.toLowerCase()}`}
              onClick={() => setActive(i)}
            >
              <img src={s.src} alt="" loading="lazy" decoding="async" />
              {s.video && (
                <span className="thumb-play" aria-hidden="true">
                  ▶
                </span>
              )}
            </button>
          ))}
        </div>
      )}
      <figcaption>
        Fig. {num} — {title}, {shot.alt}
      </figcaption>
    </figure>
  );
}

function CaseFile({ project, num, children }) {
  const { title, role, type, description, features = [], tech = [], code, live } = project;
  const links = [
    code && { href: code, label: "Code", aria: `Code for ${title} (opens in new tab)` },
    live && { href: live, label: "Live site", aria: `Live site for ${title} (opens in new tab)` },
  ].filter(Boolean);

  return (
    <div className="case-body">
      <CaseMedia project={project} num={num} />
      <div className="case-info">
        {children}
        <dl className="case-meta">
          <div>
            <dt>Role</dt>
            <dd>{role}</dd>
          </div>
          <div>
            <dt>Type</dt>
            <dd>{type}</dd>
          </div>
        </dl>
        <p className="case-about">{description}</p>
        <div>
          <p className="kicker">Key features</p>
          <ul className="case-features">
            {features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
        <ul className="tags" aria-label="Built with">
          {tech.map((t) => (
            <li key={t} className="tag">
              {t}
            </li>
          ))}
        </ul>
        {links.length > 0 ? (
          <div className="case-links">
            {links.map((l) => (
              <a key={l.label} className="btn btn-solid btn-small" href={l.href} aria-label={l.aria} {...ext}>
                {l.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        ) : (
          <p className="kicker">Links coming soon</p>
        )}
      </div>
    </div>
  );
}

const SPINE_HEIGHTS = [316, 300, 292, 326, 306];

// Desktop view (CSS shows it above 960px; smaller screens keep the index list).
// Each project is a book spine; clicking one opens it in a native modal <dialog>, which gives us
// the backdrop, Esc to close, focus trapping and focus return for free.
function Shelf() {
  const dialogRef = useRef(null);
  const [openIdx, setOpenIdx] = useState(null);
  const [peekIdx, setPeekIdx] = useState(null); // hovered or focused spine
  const n = projects.length;

  useEffect(() => {
    const d = dialogRef.current;
    if (openIdx !== null && !d.open) d.showModal();
    if (openIdx === null && d.open) d.close();
  }, [openIdx]);

  const turn = (step) => setOpenIdx((i) => (i + step + n) % n);
  const p = openIdx === null ? null : projects[openIdx];
  const num = p && pad(openIdx + 1);
  const prev = p && projects[(openIdx - 1 + n) % n];
  const next = p && projects[(openIdx + 1) % n];

  // Up to three screenshots of the hovered book float beside the shelf and lean toward the mouse.
  const peek = peekIdx === null ? null : projects[peekIdx];
  const peekPhone = Boolean(peek?.screens?.length);
  const peekShots = (peekPhone ? peek.screens : (peek?.shots ?? [])).slice(0, 3);
  const tilt = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    e.currentTarget.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };

  return (
    <div className="shelf" onPointerMove={tilt} onPointerLeave={() => setPeekIdx(null)}>
      <ol className="shelf-books" aria-label="Projects">
        {projects.map((b, i) => (
          <li key={b.id}>
            <button
              type="button"
              className="spine"
              aria-pressed={i === openIdx}
              style={{ height: SPINE_HEIGHTS[i % SPINE_HEIGHTS.length] }}
              onClick={() => setOpenIdx(i)}
              onPointerEnter={() => setPeekIdx(i)}
              onFocus={() => setPeekIdx(i)}
              onBlur={() => setPeekIdx(null)}
            >
              <span className="spine-num">{pad(i + 1)}</span>
              <span className="spine-title">{b.title}</span>
              <span className="spine-type">{b.type}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="shelf-stage" aria-hidden="true">
        {peekShots.map((s, i) => (
          <figure key={`${peek.id}-${i}`} className={`peek-card peek-${i}${peekPhone ? " is-phone" : ""}`}>
            <img src={s.src} alt="" decoding="async" />
            {i === 0 && (
              <figcaption>
                <span>
                  No. {pad(peekIdx + 1)} — {peek.title}
                </span>
                <span>Click to open ↗</span>
              </figcaption>
            )}
          </figure>
        ))}
        {peekShots.length === 0 && (
          <div className="shelf-hint kicker">
            <p>■ Hover a book to preview it</p>
            <p>■ Click to open its case file</p>
            <p>■ ← → turn the page · Esc closes</p>
          </div>
        )}
      </div>

      <dialog
        ref={dialogRef}
        className="book"
        aria-labelledby="book-title"
        onClose={() => setOpenIdx(null)}
        onClick={(e) => e.target === e.currentTarget && setOpenIdx(null)} // backdrop click
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") turn(1);
          if (e.key === "ArrowLeft") turn(-1);
        }}
      >
        {p && (
          <div className="book-window">
            <div className="book-bar">
              <span className="book-path">
                <span aria-hidden="true">■</span> <Scramble text={`Vol. 02 // No. ${num} // ${p.title}.case`} />
              </span>
              <span className="book-count">
                {num} / {pad(n)}
              </span>
              <button type="button" className="book-close" aria-label="Close" onClick={() => setOpenIdx(null)}>
                ✕
              </button>
            </div>
            <CaseFile key={p.id} project={p} num={num}>
              <div>
                <p className="kicker book-kicker">Case file — No. {num}</p>
                <h3 id="book-title" className="book-title">
                  {p.title}
                </h3>
                <p className="book-tagline">{p.tagline}</p>
              </div>
            </CaseFile>
            <div className="book-bar book-foot">
              <button type="button" onClick={() => turn(-1)}>
                ← {prev.title}
              </button>
              <span className="book-count" aria-hidden="true">
                Esc closes · ← → turn
              </span>
              <button type="button" onClick={() => turn(1)}>
                {next.title} →
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}

export default function Projects({ direction }) {
  const [open, setOpen] = useState(() => new Set(projects.filter((p) => p.featured).map((p) => p.id)));
  const allOpen = open.size === projects.length;
  const toggle = (id) =>
    setOpen((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  return (
    <Scene id="projects" className="section" direction={direction} aria-labelledby="projects-title">
      <div className="container">
        <RomanFigure art={romanArt.pontDuGard} width={592} className="banner-figure" />
        <SectionHeading id="projects-title" number={1} kicker="Selected work" title="Index" latin="Opera">
          <span className="kicker">
            {pad(projects.length)} projects / 2024—2026
          </span>
          <button
            type="button"
            className="btn btn-outline btn-small index-only"
            onClick={() => setOpen(allOpen ? new Set() : new Set(projects.map((p) => p.id)))}
          >
            {allOpen ? "Collapse all −" : "Expand all +"}
          </button>
        </SectionHeading>
        <Shelf />
        <p className="kicker index-hint index-only">Select a project to open its case file ↓</p>

        <Stagger as="ol" className="index index-only" gap={0.08}>
          {projects.map((p, i) => {
            const num = pad(i + 1);
            const isOpen = open.has(p.id);
            return (
              <StaggerItem as="li" key={p.id} className={`case${isOpen ? " is-open" : ""}`}>
                <h3>
                  <button
                    type="button"
                    className="case-row"
                    id={`case-${p.id}`}
                    aria-expanded={isOpen}
                    aria-controls={`panel-${p.id}`}
                    onClick={() => toggle(p.id)}
                  >
                    <span className="case-num">{num}</span>
                    <span className="case-title">{p.title}</span>
                    <span className="case-tagline">{p.tagline}</span>
                    <span className="case-tech">{p.tech.slice(0, 2).join(" · ")}</span>
                    {p.featured && <span className="label is-solid">Featured</span>}
                    {p.group && <span className="label">Group</span>}
                    <span className="case-toggle" aria-hidden="true">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`panel-${p.id}`}
                      role="region"
                      aria-labelledby={`case-${p.id}`}
                      className="case-panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                    >
                      <CaseFile project={p} num={num} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </Scene>
  );
}
