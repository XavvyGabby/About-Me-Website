import { motion, useReducedMotion, useSpring } from "motion/react";

// Mouse-only hover effect (touch and pen are ignored). Renders a plain element with
// reduced motion. Springs so they ease back smoothly when the pointer leaves.
const spring = { stiffness: 200, damping: 18, mass: 0.5 };

function relativePointer(e) {
  const r = e.currentTarget.getBoundingClientRect();
  return { x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5, r };
}

// A link/button that drifts towards the cursor while hovered (`strength` = share of the offset).
export function Magnetic({ as = "a", strength = 0.3, className = "", ...rest }) {
  const reduceMotion = useReducedMotion();
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);
  const Tag = motion[as];

  if (reduceMotion) return <Tag className={className} {...rest} />;

  return (
    <Tag
      className={`${className} magnetic`}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const { x: px, y: py, r } = relativePointer(e);
        x.set(px * r.width * strength);
        y.set(py * r.height * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      {...rest}
    />
  );
}
