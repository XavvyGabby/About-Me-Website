import { initials, site } from "../../data/site.js";
import { toRoman } from "../../utils/roman.js";

// Draws the ID card (front + back) and the strap texture for each theme (PORTFOLIO_PLAN §8)
// onto canvases, so the 3D badge matches the static badge without exported image files.
// Colours mirror src/styles/tokens.css — keep them in sync.
const THEMES = {
  // Light themes: warm off-white (pure white blew out under the 3D lights and vanished into the
  // cream page) plus a gold inner `frame` so the card's outline reads against the background.
  light: {
    roman: false, card: "#F3EEE3", band: "#D4AF37", strap: "#D4AF37", strapEdge: "#B8962E", strapText: "#1F1D1A",
    text: "#1F1D1A", muted: "#4A463F", accent: "#735A12", photo: "#E6DFCF", line: "#D6CDB6", frame: "#B8962E",
  },
  dark: {
    roman: false, card: "#1B1A18", band: "#D4AF37", strap: "#D4AF37", strapEdge: "#B8962E", strapText: "#121212",
    text: "#F2EFE8", muted: "#A9A396", accent: "#E0BF4F", photo: "#26241F", line: "#2F2C25",
  },
  romanLight: {
    roman: true, card: "#F1EADB", band: "#7A1F1F", strap: "#7A1F1F", strapEdge: "#B08D2E", strapText: "#F1D48A",
    text: "#2A2320", muted: "#4C433B", accent: "#7A1F1F", photo: "#E2D7C0", line: "#CFC1A3", frame: "#B08D2E",
  },
  romanDark: {
    roman: true, card: "#211915", band: "#A8322D", strap: "#A8322D", strapEdge: "#C9A24A", strapText: "#F1D48A",
    text: "#F1E9DA", muted: "#B5A895", accent: "#D9A441", photo: "#2C221C", line: "#3B2F27",
  },
};

export const themeKey = (dark, roman) => (roman ? (dark ? "romanDark" : "romanLight") : dark ? "dark" : "light");

const FONTS = {
  normal: { display: "700 SIZEpx Montserrat", body: "500 SIZEpx Montserrat", label: "500 SIZEpx 'JetBrains Mono'" },
  roman: { display: "700 SIZEpx Cinzel", body: "400 SIZEpx 'EB Garamond'", label: "600 SIZEpx Cinzel" },
};
const font = (t, kind, size) => FONTS[t.roman ? "roman" : "normal"][kind].replace("SIZE", size);

// Card face = 840x1270 px of the model's texture atlas, but the physical card is wider
// (0.716 vs 0.661 aspect). Design on a 910-wide logical canvas and squash it into 840px
// so the model's stretch cancels out and text keeps its proportions.
const FACE_W = 840;
const FACE_H = 1270;
const LW = 910;
const PAD = 70;

function faceCanvas() {
  const canvas = document.createElement("canvas");
  canvas.width = FACE_W;
  canvas.height = FACE_H;
  const ctx = canvas.getContext("2d");
  ctx.scale(FACE_W / LW, 1);
  return { canvas, ctx };
}

// With `maxWidth`, long text steps its font size down until it fits (instead of fillText's squash).
function text(ctx, str, x, y, { font: f, color, align = "left", spacing = 0, maxWidth }) {
  ctx.font = f;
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
}

function photoPath(ctx, t, x, y, w, h) {
  ctx.beginPath();
  if (t.roman) {
    // Roman arch: semicircular top, softly rounded bottom corners.
    const r = w / 2;
    ctx.moveTo(x, y + r);
    ctx.arc(x + r, y + r, r, Math.PI, 0);
    ctx.lineTo(x + w, y + h - 16);
    ctx.quadraticCurveTo(x + w, y + h, x + w - 16, y + h);
    ctx.lineTo(x + 16, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - 16);
    ctx.closePath();
  } else {
    ctx.roundRect(x, y, w, h, 40);
  }
}

function drawFront(t, portrait) {
  const { canvas, ctx } = faceCanvas();
  const center = LW / 2;

  ctx.fillStyle = t.card;
  ctx.fillRect(0, 0, LW, FACE_H);
  // Top band (the model's metal clip sits over this area).
  ctx.fillStyle = t.band;
  ctx.fillRect(0, 0, LW, 130);
  if (t.frame) {
    // Inset so the model's rounded corners don't clip it.
    ctx.strokeStyle = t.frame;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.roundRect(24, 24, LW - 48, FACE_H - 48, 36);
    ctx.stroke();
  }

  text(ctx, initials(t.roman), PAD, 232, { font: font(t, "display", 64), color: t.text, spacing: t.roman ? 4 : 0 });
  text(ctx, t.roman ? "CIVIS · DEV" : "DEVELOPER", LW - PAD, 224, {
    font: font(t, "label", 30), color: t.accent, align: "right", spacing: 6,
  });

  const pw = 440;
  const ph = 550;
  const px = center - pw / 2;
  const py = 280;
  photoPath(ctx, t, px, py, pw, ph);
  ctx.fillStyle = t.photo;
  ctx.fill();
  if (portrait) {
    ctx.save();
    ctx.clip();
    const scale = Math.max(pw / portrait.width, ph / portrait.height);
    const dw = portrait.width * scale;
    const dh = portrait.height * scale;
    ctx.drawImage(portrait, center - dw / 2, py + (ph - dh) / 2, dw, dh);
    ctx.restore();
  } else {
    ctx.setLineDash([10, 8]);
    ctx.lineWidth = 3;
    ctx.strokeStyle = t.muted;
    ctx.globalAlpha = 0.5;
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.setLineDash([]);
    text(ctx, t.roman ? "PHOTO" : "Photo", center, py + ph / 2 + 12, { font: font(t, "label", 32), color: t.muted, align: "center" });
  }

  text(ctx, site.name, center, 936, { font: font(t, "display", t.roman ? 62 : 68), color: t.text, align: "center", maxWidth: LW - PAD * 2 });
  text(ctx, site.role, center, 1000, { font: font(t, "body", t.roman ? 44 : 38), color: t.muted, align: "center", maxWidth: LW - PAD * 2 });

  ctx.fillStyle = t.line;
  ctx.fillRect(PAD, 1048, LW - PAD * 2, 3);

  const meta = { font: font(t, "label", 28), color: t.muted, spacing: 4 };
  text(ctx, site.location.toUpperCase(), PAD, 1104, meta);
  text(ctx, `ID · ${t.roman ? toRoman(site.year) : site.year}`, LW - PAD, 1104, { ...meta, align: "right" });

  // Decorative barcode (deterministic so it doesn't change between themes).
  ctx.fillStyle = t.text;
  ctx.globalAlpha = 0.85;
  const bars = [3, 1, 2, 1, 1, 3, 2, 1, 1, 2, 3, 1, 2, 2, 1, 1];
  for (let x = PAD, i = 0; x < LW - PAD; i++) {
    const w = bars[i % bars.length] * 4;
    if (i % 2 === 0) ctx.fillRect(x, 1136, Math.min(w, LW - PAD - x), 80);
    x += w;
  }
  ctx.globalAlpha = 1;

  return canvas.toDataURL("image/png");
}

function drawBack(t) {
  const { canvas, ctx } = faceCanvas();
  const center = LW / 2;

  ctx.fillStyle = t.band;
  ctx.fillRect(0, 0, LW, FACE_H);
  ctx.strokeStyle = t.strapEdge;
  ctx.lineWidth = 6;
  ctx.strokeRect(PAD / 2, 160, LW - PAD, FACE_H - 160 - PAD / 2);

  const fit = LW - PAD * 2;
  text(ctx, initials(t.roman), center, 700, {
    font: font(t, "display", 240), color: t.strapText, align: "center", spacing: t.roman ? 12 : 0, maxWidth: fit,
  });
  text(ctx, site.name.toUpperCase(), center, 860, {
    font: font(t, "label", 36), color: t.strapText, align: "center", spacing: 8, maxWidth: fit,
  });
  text(ctx, t.roman ? `ROMA · ${toRoman(site.year)}` : `PORTFOLIO · ${site.year}`, center, 920, {
    font: font(t, "label", 28), color: t.strapText, align: "center", spacing: 6,
  });

  return canvas.toDataURL("image/png");
}

// Same 1024x256 layout as the upstream lanyard.png: repeated along the band.
function drawStrap(t) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = t.strap;
  ctx.fillRect(0, 0, 1024, 256);
  ctx.fillStyle = t.strapEdge;
  ctx.fillRect(0, 0, 1024, 22);
  ctx.fillRect(0, 234, 1024, 22);

  text(ctx, t.roman ? `${initials(true)} · ROMA` : "XANDER · DEV", 512, 150, {
    font: font(t, "label", t.roman ? 76 : 70), color: t.strapText, align: "center", spacing: t.roman ? 10 : 6,
  });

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

// Resolves to { light: {front, back, strap}, dark: {...}, romanLight: {...}, romanDark: {...} } (data URLs).
export async function createBadgeTextures() {
  const fonts = [
    "700 20px Montserrat", "500 20px Montserrat", "500 20px 'JetBrains Mono'",
    "700 20px Cinzel", "600 20px Cinzel", "400 20px 'EB Garamond'",
  ];
  try {
    await Promise.all(fonts.map((f) => document.fonts.load(f)));
  } catch {
    // Fonts unavailable: the canvas falls back to system fonts.
  }
  const portrait = site.portrait ? await loadImage(site.portrait) : null;

  return Object.fromEntries(
    Object.entries(THEMES).map(([key, t]) => [key, { front: drawFront(t, portrait), back: drawBack(t), strap: drawStrap(t) }]),
  );
}
