# Xander Salamat — Portfolio v2: Project Plan & Build Brief

> **For any agent picking this up (Claude Code or otherwise):** this file is the single source of truth for the portfolio rebuild. Every decision below was made with Xander during planning, and none of them should be revisited unless he asks. Build to this spec. Where something is marked **TODO (Xander)**, leave a clearly marked placeholder rather than inventing content.
>
> Last updated: 26 September 2026

---

## 1. Goal

Rebuild Xander's existing portfolio (currently plain HTML/CSS/JS with Home, About and Contact pages) into a **single-page React site focused on his software work**. The old site's non-software content (Filipino cultural group, HYNDS internship) stays only as short entries in an Experience timeline, with no photo carousels.

- **Owner:** Xander Gabriel E. Salamat, a Level 6 diploma student in Auckland, NZ, aspiring full-stack developer
- **GitHub:** `xavvygabby` (confirm)
- **Current repo:** `xavvygabby/about-me-website` (the new site replaces its contents)
- **Hosting:** GitHub Pages, free `xavvygabby.github.io/<repo>/` address (no custom domain for now)

---

## 2. Tech stack & setup

| Item | Decision |
|---|---|
| Framework | **React + Vite** |
| Language | **JavaScript (JSX)**, not TypeScript |
| Styling | **Plain CSS with CSS custom properties** (no Tailwind) |
| Animation | **[Motion](https://motion.dev/docs/react-animation)**: `npm install motion`, `import { motion } from "motion/react"` |
| 3D badge | **[React Bits — Lanyard](https://reactbits.dev/components/lanyard)**, JS + CSS variant (uses React Three Fiber, Drei, Rapier, MeshLine). Licence: MIT + Commons Clause, fine for personal/commercial sites |
| Contact form | **[Formspree](https://formspree.io)**, free plan (50 submissions/month) |
| Linting | **None.** Delete `.github/workflows/super-linter.yml` |
| Deploy | GitHub Actions workflow that builds with Vite and deploys to GitHub Pages on push to `main` |
| Vite `base` | `"./"` (relative paths so it works under `/<repo>/` without hard-coding the repo name) |
| Node | 20+ |

### Suggested file structure

```
/
├─ index.html
├─ package.json
├─ vite.config.js            # base: "./"
├─ public/
│  ├─ images/roman/          # colosseum.png, pont-du-gard.png, caesar.png, trajan.png (cut-outs)
│  ├─ images/projects/       # TODO (Xander): project screenshots
│  ├─ badge/                 # lanyard card textures, one per theme (see §8)
│  └─ Xander-Salamat-CV.pdf  # TODO (Xander): added later
├─ src/
│  ├─ main.jsx
│  ├─ App.jsx
│  ├─ data/
│  │  ├─ site.js             # name, links, email, formspreeId, cv filename
│  │  ├─ projects.js
│  │  ├─ skills.js
│  │  ├─ experience.js
│  │  └─ credits.js          # image credits (see §9)
│  ├─ hooks/
│  │  ├─ useTheme.js         # dark + roman state, persisted (see §4)
│  │  └─ useScrollDirection.js
│  ├─ components/
│  │  ├─ ThemeControls.jsx   # floating pill, top-right
│  │  ├─ AuraBackground.jsx  # fixed Warm Ash gradient (see §5)
│  │  ├─ Scene.jsx           # Motion scroll-transition wrapper (see §6)
│  │  ├─ Hero.jsx  Badge.jsx  Projects.jsx  SkillsAbout.jsx
│  │  ├─ Experience.jsx  Contact.jsx  Footer.jsx  BackToTop.jsx
│  │  └─ RomanFigure.jsx     # captioned Roman photo (Roman mode only)
│  └─ styles/
│     ├─ tokens.css          # the 4 theme palettes as CSS variables
│     └─ global.css
└─ .github/workflows/deploy.yml
```

Keep content in `src/data/*`, so adding a project means editing a list, not JSX.

---

## 3. Page structure (single page, NO nav bar)

The nav bar is **removed entirely**. The page is one continuous scroll made of distinct "scenes". Order:

1. **Hero** (front page)
2. **Projects**
3. **Skills + About** (one combined scene / transition group)
4. **Experience**
5. **Contact**
6. **Footer**

### Persistent UI

- **Theme controls:** a floating pill fixed at the **top-right** with two buttons:
  - **Dark mode toggle:** moon/sun icon, `aria-label` "Switch to dark/light mode"
  - **Roman toggle:** laurel icon + "Roman" label, `aria-pressed`, set in Cinzel
- **Back-to-top button:** bottom-right, appears after scrolling roughly 400px. Smooth scroll, instant when reduced motion is on.
- **"Scroll to explore" hint** at the bottom of the hero (Roman: "DESCENDE — SCROLL"), since there's no nav.

### Section details

**Hero**
- Eyebrow: "Hi, my name is" (Roman: "SALVE — WELCOME, I AM")
- H1: **Xander Salamat**
- Role: *Aspiring Full-Stack Developer*
- Intro: "I'm a Level 6 diploma student in Auckland, building web apps with React and JavaScript. I'm looking for internships and junior roles where I can keep learning and ship real things."
- Buttons: **View my work** (solid) → `#projects`; **Get in touch** (outlined) → `#contact`; **Resume** (text + download icon) → CV PDF, shown **only if** `site.cv` is set
- Icon links: GitHub, LinkedIn, Email
- Right side: **lanyard badge** (see §8), with a small "← drag me" hint (Roman: "← TRAHE ME · DRAG ME")
- Roman mode: **Colosseum** photo below the hero content (see §7)

**Projects** (label `01.` / Roman `I.` + italic subtitle *Opera*)
- One **featured** card (screenshot + title + 2–3 sentences + tech tags + Code / Live demo links)
- A 2-column grid of smaller cards (screenshot 16:9, title, one-liner, tags, links)
- Include "Personal portfolio v2" (this site) as a real project
- Placeholder cards use a dashed border and a "Coming soon" label (Roman: "MOX — COMING SOON")
- Roman mode: **Pont du Gard** photo banner above the heading
- **TODO (Xander):** real projects and screenshots (he has new files with project photos coming)

**Skills + About** (one animated group)
- Skills (`02.` / `II.` *Artes*): 4 columns of tags. No percentage bars.
  - Languages: HTML, CSS, JavaScript
  - Frameworks: React
  - Tools: Git, GitHub, GitHub Actions, VS Code, Vite
  - Currently learning (dashed, softer style): TypeScript, Node.js
- About (`03.` / `III.` *De me*): 2–3 short paragraphs + an info card (📍 Auckland, NZ · 🎓 Level 6 Diploma — **TODO field/provider** · 💼 Open to internships & junior roles). Use inline SVG icons, not emoji.
  - Paragraph 1: **TODO (Xander):** how he got into coding
  - Paragraph 2: "I'm studying towards a Level 6 diploma and enjoy building clean, practical web apps. Right now I'm focused on React and on getting real-world experience wherever I can."
  - Paragraph 3: "When I'm not coding I'm biking, gaming, watching Formula 1, or reading about the history of Rome — which is where this site's Roman theme comes from."
  - Roman mode: **Julius Caesar bust** above the info card

**Experience** (`04.` / `IV.` *Cursus honorum*): vertical timeline, gold line, newest first
- **Level 6 Diploma student**, [Provider, TODO], 2025 — Present: [one line on what it covers, TODO]
- **Intern**, HYNDS Support Centre, Aug — Sep 2024: "Supported inventory organisation and storage management, and shadowed staff across teams to learn how collaboration drives daily operations."
- **Co-founder & Leader**, Filipino Cultural Group, Papakura High School, 2023 — 2024: "Helped start the school's first Filipino student group and launch its first Filipino Language Week, with performances and traditional food."
- Roman mode: **Trajan's Column** photo beside the timeline. Roman dates use numerals (e.g. "AUG — SEP MMXXIV").

**Contact** (`05. Contact` / `V. — SCRIBE MIHI`)
- Heading "Let's work together", subline "I'm open to internships, junior roles and collaborations. Send me a message and I'll get back to you."
- Formspree form: Name, Email, Message, Send (see §10)
- "Or email me directly at **[email]**" with a copy-to-clipboard button
- Roman mode: **Via Appia line drawing** (road, cypress trees, "M·P·I" milestone) with caption "Via Appia, 312 BC — all roads lead to Rome, and this one leads to my inbox". This one stays an **SVG drawing**, not a photo.
- Form wording stays normal in Roman mode. Only the heading gets the Latin flourish.

**Footer**
- "Designed & built by Xander Salamat · © 2026" (Roman: "© MMXXVI")
- Links: GitHub, LinkedIn, "View source ↗" (repo)
- **Image credits** line (see §9)
- Roman mode: motto *"Roma non uno die aedificata est" — and neither was this site.*, plus a Greek-key (meander) border

---

## 4. Themes

Two **independent** toggles, giving 4 combinations: **Light** (default), **Dark**, **Roman light**, **Roman dark**.

- **Default for first-time visitors:** normal **Light** theme, regardless of OS setting (do NOT follow `prefers-color-scheme`)
- **Persist** the visitor's choice (`dark` and `roman` booleans) in `localStorage`. Wrap every read and write in `try/catch` and fall back to Light silently if storage is unavailable.
- Apply the theme via attributes on `<html>` (e.g. `data-mode="dark"` `data-roman="true"`) and CSS variables. To avoid a flash of the wrong theme, set the attributes in a tiny inline script in `index.html` before React mounts.

### Typography

| | Normal (Light/Dark) | Roman |
|---|---|---|
| Display / headings | Montserrat 700 | Cinzel 700 |
| Body | Montserrat 400/500, 17px | EB Garamond 400, 19px |
| Labels / numerals | JetBrains Mono | Cinzel, letter-spacing 2px |
| Tags | JetBrains Mono | EB Garamond |
| H1 | 76px, tracking −1.5px | 68px, tracking +1px |

Google Fonts: `Montserrat:wght@400;500;600;700`, `JetBrains+Mono:wght@400;500`, `Cinzel:wght@500;600;700`, `EB+Garamond:ital,wght@0,400;0,500;1,400`.

### Shape

| | Normal | Roman |
|---|---|---|
| Controls / buttons radius | 10px | 3px |
| Cards | 16px | 4px |
| Inner (screenshots, inputs) | 10px | 2px |
| Pills / tags | 999px | 2px |
| Photo frame | 16px | arch: `170px 170px 6px 6px` |

### Colour tokens (final, contrast-checked)

```css
/* Light (default) */
--bg:#FAF8F2; --surface:#FFFFFF; --surface-2:#F1EDE2; --border:#E6E0CF;
--text:#1F1D1A; --muted:#4A463F; --accent:#D4AF37; --accent-text:#735A12;
--btn-bg:#D4AF37; --btn-text:#1F1D1A; --tag-bg:#F6F0DC; --tag-text:#6E5715;
--ornament:#D4AF37;
--shadow:0 1px 2px rgba(31,29,26,.05), 0 8px 24px rgba(31,29,26,.06);

/* Dark */
--bg:#100E0B; --surface:#1B1A18; --surface-2:#26241F; --border:#2F2C25;
--text:#F2EFE8; --muted:#A9A396; --accent:#D4AF37; --accent-text:#E0BF4F;
--btn-bg:#D4AF37; --btn-text:#121212; --tag-bg:#2A2517; --tag-text:#E6C765;
--ornament:#D4AF37; --shadow:none;

/* Roman light */
--bg:#F4EFE4; --surface:#FBF8F1; --surface-2:#E9E1CF; --border:#D9CDB4;
--text:#2A2320; --muted:#4C433B; --accent:#7A1F1F; --accent-text:#7A1F1F;
--btn-bg:#7A1F1F; --btn-text:#FBF8F1; --tag-bg:#EFE3CC; --tag-text:#6B1B1B;
--ornament:#B08D2E; --shadow:0 1px 0 rgba(42,35,32,.08);

/* Roman dark */
--bg:#17120F; --surface:#211915; --surface-2:#2C221C; --border:#3B2F27;
--text:#F1E9DA; --muted:#B5A895; --accent:#C9A24A; --accent-text:#D9A441;
--btn-bg:#A8322D; --btn-text:#FFF7EC; --tag-bg:#34201A; --tag-text:#E7B8A4;
--ornament:#C9A24A; --shadow:none;
```

Notes:
- Bright gold `#D4AF37` is for fills, borders and buttons only. It fails as text on light backgrounds, so use `--accent-text` for gold text.
- `--muted` and `--accent-text` in the light themes were darkened on purpose so small text stays ≥ 4.5:1 over the Warm Ash gradient. Don't lighten them.

### Roman-only details
- Logo "X·S" (normal: "XS"); section numerals I.–V. with italic Latin subtitles
- Greek-key meander border (gold `--ornament`) under the top of the page and above the footer
- Photo frames become Roman arches
- Latin copy: "Salve", *Opera*, *Artes*, *De me*, *Cursus honorum*, *Scribe mihi*, "Mox" (soon), "Trahe me" (drag me), "Civis" (citizen), year MMXXVI

---

## 5. Background: "Warm Ash" aura gradient

The aura is **fixed to the viewport** (`position: fixed`, one screen tall, behind all content). It looks the same at every scroll position and must **not** stretch over the full page height, because that made the bottom of the page dark brown and unreadable.

Put the base colour on the page/body. Put the aura in a fixed, transparent container with `pointer-events:none` and `aria-hidden="true"`. Content sits above it (`position:relative; z-index:1`). Use `blur(90px)` on mobile and `blur(130px)`/`133px` on desktop.

### Light + Roman light (tuned: bottom stops lightened to 55% strength)

```css
/* base on body: #FAF8F2 (Light) or #F4EFE4 (Roman light) */
.aura-l1 { background: linear-gradient(rgba(0,0,0,0) 0%, rgba(214,204,190,0.12) 28%, rgb(255,255,255) 18%, rgb(223,214,203) 68%, rgb(207,196,182) 100%);
           mix-blend-mode: multiply; filter: blur(130px); }
.aura-l2 { background: linear-gradient(rgba(0,0,0,0) 0%, rgba(214,204,190,0.22) 34%, rgb(255,255,255) 66%, rgb(223,214,203) 82%, rgb(207,196,182) 100%);
           mix-blend-mode: multiply; filter: blur(130px); }
```
Measured worst case at the bottom of the screen: muted text ≈ 4.9:1 (Light) and ≈ 4.7:1 (Roman light). **Don't darken further.**

### Dark + Roman dark (original stops, layer 1 at 20% opacity)

```css
/* base on body: #100E0B (Dark) or #17120F (Roman dark) */
.aura-d1 { background: linear-gradient(rgba(0,0,0,0) 0%, rgba(214,204,190,0.12) 28%, rgb(255,255,255) 18%, rgb(196,181,160) 68%, rgb(168,148,122) 100%);
           mix-blend-mode: hard-light; opacity: 0.2; filter: blur(130px); }
.aura-d2 { background: linear-gradient(rgba(0,0,0,0) 0%, rgba(214,204,190,0.22) 34%, rgb(255,255,255) 66%, rgb(196,181,160) 82%, rgb(168,148,122) 100%);
           mix-blend-mode: soft-light; opacity: 0.19; filter: blur(133px); }
```
At the original full opacity the middle of the screen rendered as light sand (~`rgb(180,164,143)`), which made light text unreadable. At 0.2 the brightest point is ~`rgb(57,51,42)`: muted ≈ 5:1, gold ≈ 7:1, text ≈ 11:1. **Max safe opacity ≈ 0.28.**

Add `transform: translateZ(0); will-change: transform;` to every layer.

---

## 6. Scroll transitions (Motion)

Each scene fades and slides as it enters or leaves the viewport, **in the direction of scroll**:
- Scrolling down: the next scene rises in from below (y +56px → 0) and the scene you're leaving drifts up and fades (0 → −56px).
- Scrolling up: the reverse, with scenes dropping back in from above.
- Duration about 0.7s, `easeOut`. Re-triggers every time (`once: false`).
- **Skills + About animate together as one scene.**
- Wrap the app in `<MotionConfig reducedMotion="user">`. With reduced motion on, show everything with no movement.

```jsx
import { motion } from "motion/react";

const scene = {
  hidden: (dir) => ({ opacity: 0, y: dir === "down" ? 56 : -56 }),
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export function Scene({ children, direction, ...rest }) {
  return (
    <motion.section variants={scene} custom={direction}
      initial="hidden" whileInView="visible"
      viewport={{ once: false, amount: 0.2 }} {...rest}>
      {children}
    </motion.section>
  );
}
// direction comes from a small useScrollDirection() hook (Motion's useScroll + useMotionValueEvent)
```

Also: hover transitions around 200ms, and a cross-fade (`AnimatePresence`) for Roman-only elements appearing and disappearing when the toggle changes.

---

## 7. Roman artwork (Roman mode only)

Photos are **background-removed PNG cut-outs** that Xander made. Show them frameless with `filter: drop-shadow(0 14px 22px rgba(0,0,0,.22))`. Each gets an italic caption plus a small credit line (see §9).

| Section | Work | Display width | Caption |
|---|---|---|---|
| Hero | **Colosseum** | ~582px | "Amphitheatrum Flavium — the Colosseum, completed 80 AD" |
| Projects | **Pont du Gard** aqueduct | ~592px | "Pont du Gard aqueduct — Roman engineering, 1st century AD. Built to last, like good code." |
| About | **Julius Caesar** bust | ~250px | "*Julius Caesar* by Andrea di Pietro di Marco Ferrucci, ca. 1512–14. *Veni, vidi, vici* — I came, I saw, I coded." |
| Experience | **Trajan's Column** | ~220px | "Trajan's Column, 113 AD — a story carved as a spiral timeline" |
| Contact | Via Appia (**SVG drawing**) | 600px | "Via Appia, 312 BC — all roads lead to Rome, and this one leads to my inbox" |

⚠️ The current cut-outs are only ~400px tall. **TODO (Xander):** re-export from the high-res originals (all are 5,000px+ on Commons) at ≥1200px wide. Serve as WebP/AVIF with `loading="lazy"`.

---

## 8. Lanyard badge (hero)

Use **React Bits `<Lanyard />`** (JS + CSS variant) in place of a photo frame: a draggable 3D ID card on a physics strap hanging from the top of the screen.

- **Card design per theme** (export as the card texture image, and swap it when the theme changes):

| Theme | Card | Top band | Strap | Strap text |
|---|---|---|---|---|
| Light | `#FFFFFF` | `#D4AF37` | `#D4AF37` (edges `#B8962E`) | "XANDER · DEV" in `#1F1D1A`, JetBrains Mono |
| Dark | `#1B1A18` | `#D4AF37` | `#D4AF37` | `#121212` |
| Roman light | `#FBF8F1` | `#7A1F1F` | `#7A1F1F` (edges `#B08D2E`) | "X·S · ROMA" in `#F1D48A`, Cinzel |
| Roman dark | `#211915` | `#A8322D` | `#A8322D` (edges `#C9A24A`) | `#F1D48A` |

- **Card content:** logo (XS / X·S), tag ("DEVELOPER" / "CIVIS · DEV"), photo (**TODO (Xander)**, arch-shaped in Roman), "Xander Salamat", "Aspiring Full-Stack Developer", "AUCKLAND, NZ", "ID · 2026" / "ID · MMXXVI", decorative barcode. Card corners: 18px normal, 6px Roman.
- **Performance:** lazy-load the 3D bundle (`React.lazy` + `Suspense`) after first paint.
- **Fallback:** on small screens and with reduced motion, show a **static image** of the card instead.
- The card is decorative. Name and role must also exist as real text in the hero H1 and role line, so the badge gets `aria-hidden` or a short `aria-label`.

---

## 9. Image credits & licences

All links go into the captions **and** a footer "Image credits" line. CC BY-SA 4.0 also requires stating changes ("background removed") and sharing the edited cut-outs under the same licence. Add to the footer: "Edited photos are shared under CC BY-SA 4.0."

| Image | Credit | Licence | Source |
|---|---|---|---|
| Colosseum | FeaturedPics | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | https://commons.wikimedia.org/wiki/File:Colosseo_2020.jpg |
| Pont du Gard | Krzysztof Golik | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | https://commons.wikimedia.org/wiki/File:Pont_du_Gard_(14).jpg |
| Trajan's Column | Alvesgaspar | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | https://commons.wikimedia.org/wiki/File:Trajan_column_(Rome)_September_2015-2.jpg |
| Julius Caesar bust | The Metropolitan Museum of Art, New York | Open Access, public domain | https://www.metmuseum.org/art/collection/search/192717 |

Credit format: `Photo: <Author>, <CC BY-SA 4.0 link>, via Wikimedia Commons (background removed)`

❌ **Do not use** the Pont du Gard photo from uzes-pontdugard.com (© A. Rodriguez, no reuse licence). It was replaced by the Commons photo above.

---

## 10. Contact form (Formspree) & Resume

**Formspree**
- `site.formspreeId` in `src/data/site.js`. **TODO (Xander):** create the form and paste the ID.
- If there's no ID yet, fall back to a `mailto:` link with the message pre-filled.
- Validation: inline field errors ("Please enter a valid email"). Button shows "Sending…". Show a clear success message, or an error message with the email as backup. Set reply-to to the visitor's email.
- Use real `<label>` + `<input>` pairs.

**Resume**
- **Added later.** The CV PDF goes in `public/` (e.g. `Xander-Salamat-CV.pdf`), with its filename set in `site.cv`.
- The Resume button renders **only when `site.cv` is set**, so there's never a broken link. It opens in a new tab.
- Advice for Xander: leave home address and phone off the public CV.

---

## 11. Content rules

**Include:** real projects with screenshots, role and links; honest skills only; short Experience entries; GitHub, LinkedIn and email.

**Leave off:**
- age
- the old carousel photos (they include other students, some possibly under 18). They won't be used; Xander has new project photo files.
- skill percentage bars
- a fake contact form
- untouched tutorial clones
- hobbies as a section (they get one line in About only)
- typos from the old site ("deploma", "sudies")

---

## 12. Accessibility & quality bar

- Text contrast ≥ 4.5:1 (≥ 3:1 for text 24px and up) in all four themes, **including over the aura**
- Real `<button>` / `<a href>` elements, `aria-label` on icon-only buttons, visible focus rings, touch targets ≥ 44px
- Full keyboard navigation. The theme toggles use `aria-pressed` / `aria-label`.
- `prefers-reduced-motion`: no scroll animation, no 3D physics (static badge), instant back-to-top
- Meaningful `alt` on every photo. Decorative SVGs get `aria-hidden`.
- **Mobile:** grids collapse to one column, floating controls shrink, the badge becomes a static image, and the Roman photos scale down

---

## 13. Build to-do list

- [ ] Scaffold Vite + React (JS), set `base: "./"`, install `motion` and the React Bits Lanyard dependencies
- [ ] Delete `super-linter.yml`; add `deploy.yml` (build + GitHub Pages)
- [ ] Remove the old site files and old photo folders
- [ ] `tokens.css` with the 4 palettes; `useTheme` with localStorage + no-flash inline script; default Light
- [ ] ThemeControls (floating pill) + BackToTop
- [ ] AuraBackground (fixed, light and dark variants per §5)
- [ ] Scene wrapper + `useScrollDirection` + `MotionConfig reducedMotion="user"`
- [ ] Hero + Lanyard badge (lazy 3D, static fallback, 4 card textures)
- [ ] Projects (featured + grid + placeholders), fed from `projects.js`
- [ ] Skills + About (one scene)
- [ ] Experience timeline
- [ ] Contact (Formspree + mailto fallback + copy email)
- [ ] Footer (credits, licence line, source link, Roman motto)
- [ ] Roman mode: fonts, numerals and Latin, meander, photos + captions, Via Appia SVG
- [ ] Favicon, `<title>`, meta description, Open Graph preview image
- [ ] Mobile pass, accessibility pass, contrast re-check

## 14. Waiting on Xander

- [ ] Real projects: names, descriptions, tech, links, screenshots (new files coming)
- [ ] "How I got into coding" sentence for About
- [ ] Diploma full name + provider
- [ ] LinkedIn URL, contact email, confirm GitHub `xavvygabby`, confirm Auckland
- [ ] Portrait photo for the badge
- [ ] Formspree form ID
- [ ] CV PDF (later)
- [ ] High-res re-exports of the 4 Roman cut-outs

---

### Reference

A clickable design mockup of all four themes, the scroll demo and the badge exists as a private Claude artifact, "Portfolio Theme Mockups": https://claude.ai/artifact/9chHrN1S68X5GAAGom1Xqb. Only Xander can open it unless he shares it. This document captures everything from it that's needed to build.
