// The XGS logo files live in public/images/logo/. Only their shape is used: the CSS mask (and the
// canvas tint in cardTextures.js) fills it with any colour, so one file works in dark and light mode.
// `box` = the artwork's [x, y, width, height] inside the file, so the transparent margin is cropped off.
export const LOGOS = {
  solid: { src: "images/logo/01_primary_white_on_black.png", w: 1040, h: 240, box: [87, 53, 883, 167] },
  outline: { src: "images/logo/04_outline_version.png", w: 460, h: 140, box: [15, 41, 404, 77] },
};

// Decorative by default; give it a `role="img"` + `aria-label` where it stands alone.
export default function Logo({ variant = "solid", className = "", style, ...rest }) {
  const { src, w, h, box } = LOGOS[variant];
  const [x, y, bw, bh] = box;
  const mask = `url(${src}) ${(x / (w - bw)) * 100}% ${(y / (h - bh)) * 100}% / ${(w / bw) * 100}% auto no-repeat`;
  return (
    <span
      aria-hidden="true"
      className={`logo ${className}`}
      style={{ aspectRatio: `${bw} / ${bh}`, WebkitMask: mask, mask, ...style }}
      {...rest}
    />
  );
}
