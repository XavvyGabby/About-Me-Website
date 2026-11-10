// Everything personal lives here. Empty strings are TODOs: the UI hides
// links that aren't set yet and shows a visible TODO marker for missing copy.
export const site = {
  name: "Xander Gabriel Salamat",
  initials: "XGS",
  role: "Aspiring Full-Stack Developer",
  location: "Auckland, NZ", // TODO (Xander): confirm
  year: 2026,

  email: "xandergabrielsalamat01@gmail.com",
  github: "https://github.com/XavvyGabby",
  linkedin: "https://www.linkedin.com/in/xander-gabriel-salamat-4b6178379",
  repo: "https://github.com/XavvyGabby/About-Me-Website",
  liveUrl: "https://xavvygabby.github.io/About-Me-Website/",

  formspreeId: "", // TODO (Xander): create the Formspree form and paste its ID
  cv: "", // Added later, e.g. "Xander-Salamat-CV.pdf" (file goes in public/)
  portrait: "badge/portrait.jpg", // TODO (Xander): placeholder (third-party art); swap for a real photo before publishing

  diploma: {
    title: "NZ Diploma in Software Development (Level 6)",
    provider: "Techtorium NZIIT",
  },
};

// "XGS", or "X·G·S" in Roman mode (badge logo, card back, Roman strap).
export const initials = (roman) => (roman ? site.initials.split("").join("·") : site.initials);
