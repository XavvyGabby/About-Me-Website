import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { useTexture } from "@react-three/drei";
import { useTheme } from "../hooks/useTheme.js";
import Lanyard from "./Lanyard/Lanyard.jsx";
import { createBadgeTextures, themeKey } from "./Lanyard/cardTextures.js";

// On-screen scale of the 3D scene (card ≈ 330px tall), and where the world origin sits below
// the top of the page: the hanging card spans y -1.65..0.6, so its top edge lands ~150px down.
const PIXELS_PER_UNIT = 147;
const ORIGIN_TOP = 1.64 * PIXELS_PER_UNIT;
const FOV = 20; // the Lanyard default

// Meshline draws the strap `lineWidth * canvasWidth / (2 * cameraDistance)` px wide, so a
// fixed lineWidth gets wider on wider canvases. Solve for the lineWidth that keeps it this wide.
const STRAP_PX = 24;
function strapLineWidth(width, height) {
  const cameraDistance = height / (PIXELS_PER_UNIT * 2 * Math.tan(((FOV / 2) * Math.PI) / 180));
  return (STRAP_PX * 2 * cameraDistance) / width;
}

// Canvas size plus the horizontal centre of the badge column (px from the canvas's left edge).
function useCanvasLayout(ref) {
  const [layout, setLayout] = useState(null);

  useLayoutEffect(() => {
    const canvasArea = ref.current;
    const column = canvasArea.parentElement; // .hero-badge
    const measure = () => {
      const col = column.getBoundingClientRect();
      const area = canvasArea.getBoundingClientRect();
      setLayout({
        centreX: Math.round(col.left + col.width / 2 - area.left),
        width: area.width,
        height: area.height,
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(column);
    observer.observe(canvasArea);
    return () => observer.disconnect();
  }, [ref]);

  return layout;
}

// Beside the card (pointing left at it) when there's room; otherwise centred below it.
// The card is ~240px wide, its top edge ~150px down and its bottom edge ~485px down.
const HINT_OFFSET = 135;
const HINT_MIN_WIDTH = 150;
const HINT_MAX_WIDTH = 230;

function DragHint({ roman, layout }) {
  const room = layout.width - (layout.centreX + HINT_OFFSET) - 16;
  const beside = room >= HINT_MIN_WIDTH;
  const arrow = beside ? "←" : "↑";
  // U+2011 non-breaking hyphens keep "right-click" on one line.
  return (
    <p
      className={`drag-hint${beside ? "" : " is-below"}`}
      style={
        beside
          ? { left: layout.centreX + HINT_OFFSET, maxWidth: Math.min(HINT_MAX_WIDTH, room) }
          : { left: layout.centreX }
      }
    >
      {roman ? `${arrow} TRAHE ME · DRAG ME` : `${arrow} drag me`}
      <span>{roman ? "VERTE ME · RIGHT‑CLICK TO FLIP" : "right‑click to flip"}</span>
    </p>
  );
}

function LanyardScene({ textures }) {
  const { dark, roman } = useTheme();
  const ref = useRef(null);
  const inView = useInView(ref);
  const layout = useCanvasLayout(ref);
  const current = textures[themeKey(dark, roman)];

  // The canvas covers the whole first screen of the hero, behind the text, so the card can be
  // dragged anywhere (and under the text) instead of being clipped to the badge column.
  return (
    <div ref={ref} className="badge-3d" aria-hidden="true">
      {layout && layout.width > 0 && (
        <>
          <Lanyard
            fov={FOV}
            gravity={[0, -40, 0]}
            origin={[layout.centreX, ORIGIN_TOP]}
            pixelsPerUnit={PIXELS_PER_UNIT}
            frontImage={current.front}
            backImage={current.back}
            lanyardImage={current.strap}
            lanyardWidth={strapLineWidth(layout.width, layout.height)}
            active={inView}
          />
          <DragHint roman={roman} layout={layout} />
        </>
      )}
    </div>
  );
}

// The 3D lanyard badge. Loaded lazily by Badge.jsx; shows `fallback` until its textures are ready.
export default function Badge3D({ fallback }) {
  const [textures, setTextures] = useState(null);

  useEffect(() => {
    let cancelled = false;
    createBadgeTextures().then((all) => {
      // Preload every theme's textures so toggling themes never suspends the scene.
      Object.values(all).forEach(({ front, back, strap }) => [front, back, strap].forEach((url) => useTexture.preload(url)));
      if (!cancelled) setTextures(all);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return textures ? <LanyardScene textures={textures} /> : fallback;
}
