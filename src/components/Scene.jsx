import { useEffect, useRef } from "react";
import { animate, motion, useInView, useMotionValue, useReducedMotion } from "motion/react";

const OFFSET = 56;
const TRANSITION = { duration: 0.7, ease: "easeOut" };

// A page "scene" that fades/slides in the direction of scroll, every time it enters or leaves:
//   scrolling down: enters from below (+56 -> 0), leaves upwards (0 -> -56)
//   scrolling up:   enters from above (-56 -> 0), leaves downwards (0 -> +56)
// `direction` is the ref from useScrollDirection(). With reduced motion the scene is simply shown.
export default function Scene({ as = "section", direction, children, style, ...rest }) {
  const ref = useRef(null);
  // A viewport margin (instead of an `amount` threshold) so scenes taller than the screen
  // on phones still trigger.
  const inView = useInView(ref, { margin: "-15% 0px -15% 0px" });
  const reduceMotion = useReducedMotion();
  const opacity = useMotionValue(reduceMotion ? 1 : 0);
  const y = useMotionValue(reduceMotion ? 0 : OFFSET);

  useEffect(() => {
    if (reduceMotion) {
      opacity.jump(1);
      y.jump(0);
      return;
    }
    const down = direction.current !== "up";
    let controls;
    if (inView) {
      // If fully hidden, start on the side we're scrolling towards; otherwise reverse from where it is.
      if (opacity.get() < 0.05) y.jump(down ? OFFSET : -OFFSET);
      controls = [animate(opacity, 1, TRANSITION), animate(y, 0, TRANSITION)];
    } else if (opacity.get() > 0) {
      controls = [animate(opacity, 0, TRANSITION), animate(y, down ? -OFFSET : OFFSET, TRANSITION)];
    }
    return () => controls?.forEach((c) => c.stop());
  }, [inView, reduceMotion, direction, opacity, y]);

  const Tag = motion[as];
  return (
    <Tag ref={ref} style={{ ...style, opacity, y }} {...rest}>
      {children}
    </Tag>
  );
}
