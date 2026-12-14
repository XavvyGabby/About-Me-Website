import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

const GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&@";

// Text that "decodes" from random characters, left to right, when it scrolls into view
// (every time, or only the first time with `once`). Letters and digits scramble; spaces and
// punctuation stay put so the line keeps its shape. Screen readers and reduced motion get the
// real text straight away.
export default function Scramble({ text, once = false, duration = 600 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once, amount: 0.5 });
  const reduceMotion = useReducedMotion();
  const [shown, setShown] = useState(text);

  useEffect(() => {
    if (!inView || reduceMotion) {
      setShown(text);
      return;
    }
    let raf;
    let start;
    const tick = (now) => {
      start ??= now;
      const p = Math.min(1, (now - start) / duration);
      const done = Math.floor(p * text.length);
      setShown(
        [...text]
          .map((c, i) => (i < done || !/[a-z0-9]/i.test(c) ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
          .join("")
      );
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduceMotion, text, duration]);

  return (
    <span ref={ref}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{shown}</span>
    </span>
  );
}
