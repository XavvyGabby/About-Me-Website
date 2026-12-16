import Scramble from "./Scramble.jsx";

// "01 — SELECTED WORK" kicker over a wide display title, ruled underneath. `children` sit on the
// right of the rule (counts, controls).
export default function SectionHeading({ id, number, kicker, title, children }) {
  return (
    <header className="section-heading">
      <div className="section-heading-main">
        <p className="kicker">
          <Scramble text={`${String(number).padStart(2, "0")} — ${kicker}`} />
        </p>
        <h2 id={id}>{title}</h2>
      </div>
      {children && <div className="section-heading-side">{children}</div>}
    </header>
  );
}
