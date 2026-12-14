import { lazy, Suspense } from "react";
import { Fallback3D, useCan3D } from "./three-support.jsx";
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
