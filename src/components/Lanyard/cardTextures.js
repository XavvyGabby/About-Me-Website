import { site } from "../../data/site.js";
import { LOGOS } from "../Logo.jsx";

// Draws the ID card (front + back) and the strap texture for each colour mode onto canvases, so
// the 3D badge matches the static badge without exported image files.
// Colours mirror src/styles/tokens.css — keep them in sync.
// ponytail: Roman textures were dropped with the Cyber rollout; add romanLight/romanDark back here
// when the Roman theme is rebuilt.
const ACCENT = "#FF3D00";
const THEMES = {
  dark: { card: "#161616", ink: "#F2F1EC", inkText: "#0B0B0B", muted: "#B8B6AE", photo: "#222222" },
  // Off-white (pure white blows out under the 3D lights); the black border keeps it readable on paper.
  light: { card: "#F7F6F1", ink: "#0B0B0B", inkText: "#F2F1EC", muted: "#3E3D39", photo: "#E2E0D8" },
};

export const themeKey = (dark) => (dark ? "dark" : "light");

// Canvas can't set font-variation-settings, but fontStretch picks Anybody's width axis
// (condensed = 75%, expanded = 125%, extra-expanded = 150%).
const DISPLAY = "900 SIZEpx Anybody, 'Arial Black', sans-serif";
const MONO = "700 SIZEpx 'JetBrains Mono', Consolas, monospace";
const MONO_REG = "500 SIZEpx 'JetBrains Mono', Consolas, monospace";
const sized = (f, size) => f.replace("SIZE", size);

// Card face = 840x1270 px of the model's texture atlas, but the physical card is wider
// (0.716 vs 0.661 aspect). Design on a 910-wide logical canvas and squash it into 840px
// so the model's stretch cancels out and text keeps its proportions.
const FACE_W = 840;
const FACE_H = 1270;
const LW = 910;
const PAD = 64;
const BORDER = 14;

function faceCanvas() {
  const canvas = document.createElement("canvas");
  canvas.width = FACE_W;
  canvas.height = FACE_H;
  const ctx = canvas.getContext("2d");
  ctx.scale(FACE_W / LW, 1);
  return { canvas, ctx };
}

// With `maxWidth`, long text steps its font size down until it fits (instead of fillText's squash).
function text(ctx, str, x, y, { font: f, color, align = "left", spacing = 0, stretch = "normal", maxWidth }) {
  ctx.font = f;
  if ("fontStretch" in ctx) ctx.fontStretch = stretch;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = "alphabetic";
  if ("letterSpacing" in ctx) ctx.letterSpacing = `${spacing}px`;
  for (let size = parseInt(f.match(/(\d+)px/)[1]); maxWidth && size > 12 && ctx.measureText(str).width > maxWidth; ) {
    size -= 2;
    ctx.font = f.replace(/\d+px/, `${size}px`);
  }
  ctx.fillText(str, x, y);
  if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
  if ("fontStretch" in ctx) ctx.fontStretch = "normal";
}

function barcode(ctx, color, x0, x1, y, h) {
  ctx.fillStyle = color;
  const bars = [3, 1, 2, 1, 1, 3, 2, 1, 1, 2, 3, 1, 2, 2, 1, 1];
  for (let x = x0, i = 0; x < x1; i++) {
    const w = bars[i % bars.length] * 5;
    if (i % 2 === 0) ctx.fillRect(x, y, Math.min(w, x1 - x), h);
    x += w;
  }
}

// Draws the logo `h` px tall at (x, y) in `color` (the artwork is used only for its shape).
function drawLogo(ctx, logo, color, x, y, h) {
  if (!logo) return;
  const [sx, sy, sw, sh] = LOGOS.solid.box;
  const w = (h * sw) / sh;
  const tint = document.createElement("canvas");
  tint.width = Math.ceil(w);
  tint.height = Math.ceil(h);
  const tctx = tint.getContext("2d");
  tctx.drawImage(logo, sx, sy, sw, sh, 0, 0, w, h);
  tctx.globalCompositeOperation = "source-in";
  tctx.fillStyle = color;
  tctx.fillRect(0, 0, w, h);
  ctx.drawImage(tint, x, y);
}

function drawFront(t, portrait, logo) {
  const { canvas, ctx } = faceCanvas();
  const inner = LW - BORDER * 2;

  ctx.fillStyle = t.ink; // the border
  ctx.fillRect(0, 0, LW, FACE_H);
  ctx.fillStyle = t.card;
  ctx.fillRect(BORDER, BORDER, inner, FACE_H - BORDER * 2);

  // Header bar (the model's metal clip sits over its middle): XGS left, red DEV chip right.
  ctx.fillStyle = t.ink;
  ctx.fillRect(0, 0, LW, 170);
  if (logo) drawLogo(ctx, logo, t.inkText, PAD, 71, 54);
  else text(ctx, site.initials, PAD, 118, { font: sized(MONO, 54), color: t.inkText, spacing: 4 });
  ctx.fillStyle = ACCENT;
  ctx.fillRect(LW - PAD - 150, 62, 150, 72);
  text(ctx, "DEV", LW - PAD - 75, 117, { font: sized(MONO, 44), color: "#000000", align: "center", spacing: 2 });

  // Photo, full width, with a rule under it.
  const py = 170;
  const ph = 640;
  ctx.fillStyle = t.photo;
  ctx.fillRect(BORDER, py, inner, ph);
  if (portrait) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(BORDER, py, inner, ph);
    ctx.clip();
    // The frame is wide and short, so filling its width crops away half the photo. Instead, fit the
    // head and shoulders (this slice of the photo's height) to the frame height, then stretch the
    // photo's outer pixel columns sideways so its backdrop carries on to the card edges seamlessly.
    const SLICE_TOP = 0.04;
    const SLICE_HEIGHT = 0.84;
    const sy = portrait.height * SLICE_TOP;
    const sh = portrait.height * SLICE_HEIGHT;
    const dw = (portrait.width * ph) / sh;
    const dx = LW / 2 - dw / 2;
    if (dw < inner) {
      const right = dx + dw;
      ctx.drawImage(portrait, 0, sy, 1, sh, BORDER, py, dx - BORDER + 1, ph);
      ctx.drawImage(portrait, portrait.width - 1, sy, 1, sh, right - 1, py, LW - BORDER - right + 1, ph);
    }
    ctx.drawImage(portrait, 0, sy, portrait.width, sh, dx, py, dw, ph);
    ctx.restore();
  }
  ctx.fillStyle = t.ink;
  ctx.fillRect(0, py + ph, LW, BORDER);

  const fit = LW - PAD * 2;
  text(ctx, site.name.toUpperCase(), PAD, 908, { font: sized(DISPLAY, 64), color: t.ink, spacing: 1, stretch: "semi-condensed", maxWidth: fit });
  text(ctx, site.role.toUpperCase(), PAD, 966, { font: sized(MONO_REG, 30), color: t.muted, spacing: 2, maxWidth: fit });

  const meta = { font: sized(MONO_REG, 30), color: t.ink, spacing: 3 };
  text(ctx, site.location.toUpperCase(), PAD, 1040, meta);
  text(ctx, `ID · ${site.year}`, LW - PAD, 1040, { ...meta, align: "right" });

  barcode(ctx, t.ink, PAD, LW - PAD, 1080, 110);
  ctx.fillStyle = ACCENT;
  ctx.fillRect(LW - PAD - 40, 1080, 40, 110);

  return canvas.toDataURL("image/png");
}

// Signal-red back with the big logo so the flip reads instantly in either mode.
function drawBack(logo) {
  const { canvas, ctx } = faceCanvas();
  const fit = LW - PAD * 2;

  ctx.fillStyle = "#0B0B0B";
  ctx.fillRect(0, 0, LW, FACE_H);
  ctx.fillStyle = ACCENT;
  ctx.fillRect(BORDER, BORDER, LW - BORDER * 2, FACE_H - BORDER * 2);

  ctx.fillStyle = "#0B0B0B";
  ctx.fillRect(PAD, 220, fit, 8);
  if (logo) {
    const h = 132;
    const w = (h * LOGOS.solid.box[2]) / LOGOS.solid.box[3];
    drawLogo(ctx, logo, "#0B0B0B", (LW - w) / 2, 494 - h / 2, h);
  } else {
    text(ctx, `${site.initials}/`, LW / 2, 660, {
      font: sized(DISPLAY, 300), color: "#0B0B0B", align: "center", stretch: "extra-expanded", maxWidth: fit,
    });
  }
  ctx.fillRect(PAD, 760, fit, 8);
  text(ctx, site.name.toUpperCase(), PAD, 840, { font: sized(MONO, 36), color: "#0B0B0B", spacing: 4, maxWidth: fit });
  text(ctx, `PORTFOLIO — VOL. 02 — ${site.year}`, PAD, 900, { font: sized(MONO_REG, 30), color: "#0B0B0B", spacing: 3, maxWidth: fit });
  barcode(ctx, "#0B0B0B", PAD, LW - PAD, 1060, 110);

  return canvas.toDataURL("image/png");
}

// Same 1024x256 layout as the upstream lanyard.png: repeated along the band.
function drawStrap() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = ACCENT;
  ctx.fillRect(0, 0, 1024, 256);
  ctx.fillStyle = "#0B0B0B";
  ctx.fillRect(0, 0, 1024, 18);
  ctx.fillRect(0, 238, 1024, 18);
  text(ctx, "XANDER · DEV ■", 512, 152, { font: sized(MONO, 72), color: "#0B0B0B", align: "center", spacing: 6 });

  return canvas.toDataURL("image/png");
}

function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

// Resolves to { dark: {front, back, strap}, light: {...} } (data URLs).
export async function createBadgeTextures() {
  const fonts = ["900 20px Anybody", "700 20px 'JetBrains Mono'", "500 20px 'JetBrains Mono'"];
  try {
    await Promise.all(fonts.map((f) => document.fonts.load(f)));
  } catch {
    // Fonts unavailable: the canvas falls back to system fonts.
  }
  const [portrait, logo] = await Promise.all([site.portrait ? loadImage(site.portrait) : null, loadImage(LOGOS.solid.src)]);
  const back = drawBack(logo);
  const strap = drawStrap();

  return Object.fromEntries(Object.entries(THEMES).map(([key, t]) => [key, { front: drawFront(t, portrait, logo), back, strap }]));
}
