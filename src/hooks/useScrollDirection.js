import { useRef } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";

// Returns a ref holding "down" | "up" for the latest scroll movement.
// A ref (not state) so scrolling never re-renders the page.
export function useScrollDirection() {
  const { scrollY } = useScroll();
  const direction = useRef("down");

  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (y > previous) direction.current = "down";
    else if (y < previous) direction.current = "up";
  });

  return direction;
}
