import { useId } from "react";

// Greek-key (meander) border strip, drawn in --ornament gold. Decorative.
export default function Meander({ className = "" }) {
  const id = useId();
  return (
    <svg className={`meander ${className}`} width="100%" height="16" aria-hidden="true" focusable="false">
      <defs>
        <pattern id={id} width="16" height="16" patternUnits="userSpaceOnUse">
          <path
            d="M0 1H16M0 15H16M3.2 15V4H12.8V12H7.2V8H9.6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="square"
          />
        </pattern>
      </defs>
      <rect width="100%" height="16" fill={`url(#${id})`} />
    </svg>
  );
}
