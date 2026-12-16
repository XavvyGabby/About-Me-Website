import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { projects } from "../data/projects.js";
import { PHONE, useMedia } from "../hooks/useMedia.js";
import Scene from "./Scene.jsx";
import { Stagger, StaggerItem } from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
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

// The pieces of a case file. Optional fields (team, when, built, challenge) only show when filled.
function CaseMeta({ project }) {
  const rows = [
    ["Role", project.role],
    ["Type", project.type],
    ["Team", project.team],
    ["When", project.when],
  ].filter(([, value]) => value);
  return (
    <dl className="case-meta">
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function CaseList({ label, items }) {
  if (!items?.length) return null;
  return (
    <div>
      <p className="kicker">{label}</p>
      <ul className="case-features">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function CaseChallenge({ text }) {
  if (!text) return null;
  return (
    <div className="case-challenge">
      <p className="kicker">Hardest problem</p>
      <p>{text}</p>
    </div>
  );
}

function CaseTags({ tech = [] }) {
  return (
    <ul className="tags" aria-label="Built with">
      {tech.map((t) => (
        <li key={t} className="tag">
          {t}
        </li>
      ))}
    </ul>
  );
}

function CaseLinks({ project }) {
  const { title, code, live } = project;
  const links = [
    code && { href: code, label: "Code", aria: `Code for ${title} (opens in new tab)` },
    live && { href: live, label: "Live site", aria: `Live site for ${title} (opens in new tab)` },
  ].filter(Boolean);
  if (links.length === 0) return <p className="kicker">Links coming soon</p>;
  return (
    <div className="case-links">
      {links.map((l) => (
        <a key={l.label} className="btn btn-solid btn-small" href={l.href} aria-label={l.aria} {...ext}>
          {l.label} <span aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  );
}

function CaseWriteUp({ project }) {
  return (
    <>
      <p className="case-about">{project.description}</p>
      <CaseList label="What I built" items={project.built} />
      <CaseList label="Key features" items={project.features} />
      <CaseChallenge text={project.challenge} />
    </>
  );
}

// Media beside the write-up: the two-page book window.
function CaseFile({ project, num, children }) {
  return (
    <div className="case-body">
      <CaseMedia project={project} num={num} />
      <div className="case-info">
        {children}
        <CaseMeta project={project} />
        <CaseWriteUp project={project} />
        <CaseTags tech={project.tech} />
        <CaseLinks project={project} />
      </div>
    </div>
  );
}

// Projects with wide screenshots or a clip (desktop apps, websites, games) get the room they
// need: a Preview tab with big media and a one-line summary, and a Case file tab with the
// full write-up.
function DesktopBook({ project, num, tab, setTab }) {
  const { title, tagline, role, type, team, tech = [], live, shots } = project;
  const chips = [role, team ? `${type} · ${team}` : type];
  return (
    <>
      <div className="book-tabs" role="tablist" aria-label={`${title}: views`}>
        <button
          type="button"
          role="tab"
          id="book-tab-preview"
          aria-selected={tab === "preview"}
          aria-controls="book-panel"
          onClick={() => setTab("preview")}
        >
          <span aria-hidden="true">▶</span> Preview
        </button>
        <button
          type="button"
          role="tab"
          id="book-tab-case"
          aria-selected={tab === "case"}
          aria-controls="book-panel"
          onClick={() => setTab("case")}
        >
          Case file
        </button>
      </div>

      {tab === "preview" ? (
        <div role="tabpanel" id="book-panel" aria-labelledby="book-tab-preview" className="book-preview">
          <CaseMedia project={project} num={num} />
          <div className="book-summary">
            <div>
              <p>
                <b id="book-title" className="book-summary-title">
                  {title}
                </b>{" "}
                <span className="book-tagline">— {tagline}</span>
              </p>
              <ul className="book-chips" aria-label="Quick facts">
                {chips.map((c) => (
                  <li key={c} className="is-solid">
                    {c}
                  </li>
                ))}
                {tech.slice(0, 3).map((t) => (
                  <li key={t}>{t}</li>
                ))}
                {tech.length > 3 && <li>+{tech.length - 3}</li>}
              </ul>
            </div>
            {live ? (
              <a className="btn btn-solid" href={live} aria-label={`Live site for ${title} (opens in new tab)`} {...ext}>
                Live site <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <button type="button" className="btn btn-outline" onClick={() => setTab("case")}>
                Read case file
              </button>
            )}
          </div>
        </div>
      ) : (
        <div role="tabpanel" id="book-panel" aria-labelledby="book-tab-case" className="book-case">
          <div className="book-case-main">
            <div>
              <p className="kicker book-kicker">Case file — No. {num}</p>
              <h3 id="book-title" className="book-title">
                {title}
              </h3>
              <p className="book-tagline">{tagline}</p>
            </div>
            <CaseWriteUp project={project} />
          </div>
          <aside className="book-case-side">
            <button type="button" className="book-mini" onClick={() => setTab("preview")}>
              <img src={shots[0].src} alt="" decoding="async" />
              <span>
                <span aria-hidden="true">▶</span> {shots[0].video ? "Watch clip" : "Preview"} · {shots.length}{" "}
                {shots.length === 1 ? "shot" : "shots"}
              </span>
            </button>
            <CaseMeta project={project} />
            <CaseTags tech={tech} />
            <CaseLinks project={project} />
          </aside>
        </div>
      )}
    </>
  );
}

const SPINE_HEIGHTS = [316, 300, 292, 326, 306];

// Desktop (above 960px). Each project is a book spine; hovering floats up to three of its
// screenshots beside the shelf, clicking opens it in the book window.
function Shelf({ openIdx, onOpen }) {
  const [peekIdx, setPeekIdx] = useState(null); // hovered or focused spine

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
              onClick={() => onOpen(i)}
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
    </div>
  );
}

// Phones and tablets: the spines lie stacked like books on a table. The first tap pulls one out
// and shows a screenshot; tapping it again opens the book.
function SpineStack({ onOpen }) {
  const [pulled, setPulled] = useState(null);
  return (
    <div className="index-only">
      <p className="kicker stack-hint" id="stack-hint">
        Tap a spine to pull it out · tap again to open
      </p>
      <Stagger as="ol" className="stack" aria-label="Projects" gap={0.06}>
        {projects.map((b, i) => {
          const isPulled = pulled === i;
          const media = b.screens?.length ? b.screens : (b.shots ?? []);
          return (
            <StaggerItem as="li" key={b.id} className={isPulled ? "is-pulled" : undefined}>
              {isPulled && media[0] && (
                <figure className={`stack-peek${b.screens?.length ? " is-phone" : ""}`} aria-hidden="true">
                  <img src={media[0].src} alt="" decoding="async" />
                  <figcaption>
                    {b.title} · {media.length} {media.length === 1 ? "shot" : "shots"}
                  </figcaption>
                </figure>
              )}
              <button
                type="button"
                className={`stack-spine s-${i % 5}`}
                aria-describedby="stack-hint"
                aria-haspopup="dialog"
                aria-expanded={isPulled}
                onClick={() => (isPulled ? onOpen(i) : setPulled(i))}
              >
                <span className="stack-num">{pad(i + 1)}</span>
                <span className="stack-title">{b.title}</span>
                <span className="stack-type">{isPulled ? "Open ↗" : b.type}</span>
              </button>
            </StaggerItem>
          );
        })}
      </Stagger>
    </div>
  );
}

// The book window, a native modal <dialog> (backdrop, Esc to close, focus trapping and focus
// return for free). Desktop: two pages, or Preview / Case file tabs for desktop projects.
// Phones: one full-screen page with the whole case file.
function Book({ openIdx, setOpenIdx, phone }) {
  const dialogRef = useRef(null);
  const [tab, setTab] = useState("preview"); // desktop projects: Preview or Case file
  const n = projects.length;

  useEffect(() => {
    const d = dialogRef.current;
    if (openIdx !== null && !d.open) d.showModal();
    if (openIdx === null && d.open) d.close();
  }, [openIdx]);

  useEffect(() => setTab("preview"), [openIdx]); // every project opens on its preview

  const turn = (step) => setOpenIdx((i) => (i + step + n) % n);
  const p = openIdx === null ? null : projects[openIdx];
  const num = p && pad(openIdx + 1);
  const prev = p && projects[(openIdx - 1 + n) % n];
  const next = p && projects[(openIdx + 1) % n];
  const desktop = Boolean(p && !phone && !p.screens?.length && p.shots?.length);
  const heading = p && (
    <div>
      <p className="kicker book-kicker">Case file — No. {num}</p>
      <h3 id="book-title" className="book-title">
        {p.title}
      </h3>
      <p className="book-tagline">{p.tagline}</p>
    </div>
  );

  return (
    <dialog
      ref={dialogRef}
      className={`book${desktop ? " is-desktop" : ""}${phone ? " is-phone" : ""}`}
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
          {phone ? (
            <div key={p.id} className="pbook-page">
              {heading}
              <CaseMeta project={p} />
              <CaseMedia project={p} num={num} />
              <CaseWriteUp project={p} />
              <CaseTags tech={p.tech} />
              <CaseLinks project={p} />
            </div>
          ) : desktop ? (
            <DesktopBook key={p.id} project={p} num={num} tab={tab} setTab={setTab} />
          ) : (
            <CaseFile key={p.id} project={p} num={num}>
              {heading}
            </CaseFile>
          )}
          <div className="book-bar book-foot">
            <button type="button" onClick={() => turn(-1)} aria-label={phone ? `Previous: ${prev.title}` : undefined}>
              ← <span className="foot-title">{prev.title}</span>
            </button>
            <span className="book-count" aria-hidden="true">
              {phone ? `Next: ${next.title}` : "Esc closes · ← → turn"}
            </span>
            <button type="button" onClick={() => turn(1)} aria-label={phone ? `Next: ${next.title}` : undefined}>
              <span className="foot-title">{next.title}</span> →
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}

export default function Projects({ direction }) {
  const [openIdx, setOpenIdx] = useState(null);
  const phone = useMedia(PHONE);

  return (
    <Scene id="projects" className="section" direction={direction} aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading id="projects-title" number={1} kicker="Selected work" title="Index">
          <span className="kicker">
            {pad(projects.length)} projects / 2024—2026
          </span>
        </SectionHeading>
        <Shelf openIdx={openIdx} onOpen={setOpenIdx} />
        <SpineStack onOpen={setOpenIdx} />
        <Book openIdx={openIdx} setOpenIdx={setOpenIdx} phone={phone} />
      </div>
    </Scene>
  );
}
