import { useTheme } from "../hooks/useTheme.js";
import { toRoman } from "../utils/roman.js";
import RomanOnly from "./RomanOnly.jsx";

// "01. Projects" normally; "I. Projects" + italic Latin subtitle in Roman mode.
export default function SectionHeading({ id, number, title, latin }) {
  const { roman } = useTheme();
  return (
    <header className="section-heading">
      <h2 id={id}>
        <span className="section-num">{roman ? `${toRoman(number)}.` : `${String(number).padStart(2, "0")}.`}</span>{" "}
        {title}
      </h2>
      <RomanOnly as="p" className="section-latin" lang="la">
        {latin}
      </RomanOnly>
      <span className="section-rule" aria-hidden="true" />
    </header>
  );
}
