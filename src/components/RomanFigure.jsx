import RomanOnly from "./RomanOnly.jsx";

export function Credit({ credit }) {
  const isCommons = credit.source.includes("wikimedia.org");
  return (
    <span className="credit">
      Photo:{" "}
      {isCommons ? (
        <>
          {credit.author},{" "}
          <a href={credit.licence.url} target="_blank" rel="noopener noreferrer">
            {credit.licence.name}
          </a>
          , via{" "}
          <a href={credit.source} target="_blank" rel="noopener noreferrer">
            Wikimedia Commons
          </a>
        </>
      ) : (
        <>
          <a href={credit.source} target="_blank" rel="noopener noreferrer">
            {credit.author}
          </a>
          , {credit.licence.name}
        </>
      )}
      {credit.edited && " (background removed)"}
    </span>
  );
}

// Captioned, frameless background-removed photo. Only rendered in Roman mode.
export default function RomanFigure({ art, width, caption, className = "" }) {
  return (
    <RomanOnly as="figure" className={`roman-figure ${className}`} style={{ "--fig-width": `${width}px` }}>
      <img src={art.src} width={art.width} height={art.height} alt={art.alt} loading="lazy" decoding="async" />
      <figcaption>
        <span className="roman-caption">{caption ?? art.caption}</span>
        <Credit credit={art.credit} />
      </figcaption>
    </RomanOnly>
  );
}
