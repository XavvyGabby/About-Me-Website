import { Component, lazy, Suspense, useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { useTheme } from "../hooks/useTheme.js";
import { initials, site } from "../data/site.js";
import { toRoman } from "../utils/roman.js";
import Logo from "./Logo.jsx";

const Badge3D = lazy(() => import("./Badge3D.jsx"));

// Static ID badge: used on small/touch screens, with reduced motion, without WebGL,
// and while the 3D badge loads. Decorative: the name and role are real text in the hero.
function StaticBadge() {
  const { roman } = useTheme();

  return (
    <div className="badge" aria-hidden="true">
      <div className="badge-strap">
        <span>{"XANDER · DEV ■ ".repeat(4)}</span>
      </div>
      <div className="badge-card">
        <div className="badge-head">
          {roman ? <span>{initials(true)}</span> : <Logo className="badge-logo" />}
          <span className="badge-chip">DEV</span>
        </div>
        <div className="badge-photo">{site.portrait ? <img src={site.portrait} alt="" /> : <span>Photo</span>}</div>
        <div className="badge-body">
          <p className="badge-name">{site.name}</p>
          <div className="badge-meta">
            <span>{site.location}</span>
            <span>ID · {roman ? toRoman(site.year) : site.year}</span>
          </div>
          <div className="badge-barcode" />
        </div>
      </div>
    </div>
  );
}

function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

// 3D only on large screens with a mouse (touch dragging would fight page scrolling), and
// only after the page is idle so the 3D bundle never delays first paint.
function useCan3D() {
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

class Fallback3D extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export default function Badge() {
  const can3D = useCan3D();
  if (!can3D) return <StaticBadge />;

  return (
    <Fallback3D fallback={<StaticBadge />}>
      <Suspense fallback={<StaticBadge />}>
        <Badge3D fallback={<StaticBadge />} />
      </Suspense>
    </Fallback3D>
  );
}
