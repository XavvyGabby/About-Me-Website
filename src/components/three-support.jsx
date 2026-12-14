import { Component, useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

export function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

// Interactive 3D only on large screens with a mouse (touch dragging would fight page scrolling),
// without reduced motion, and only after the page is idle so the 3D bundle never delays first paint.
export function useCan3D() {
  const reduceMotion = useReducedMotion();
  const [capable, setCapable] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 961px) and (hover: hover) and (pointer: fine)");
    const update = () => setCapable(mq.matches && hasWebGL());
    const start = () => {
      update();
      mq.addEventListener("change", update);
    };
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(start, { timeout: 1500 })
      : window.setTimeout(start, 300);
    return () => {
      (window.cancelIdleCallback ?? window.clearTimeout)(idle);
      mq.removeEventListener("change", update);
    };
  }, []);

  return capable && !reduceMotion;
}

// Shows `fallback` if a 3D scene throws (lost WebGL context, failed model load...).
export class Fallback3D extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (this.props.fallback ?? null) : this.props.children;
  }
}
