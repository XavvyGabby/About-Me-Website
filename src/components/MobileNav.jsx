import { useEffect, useState } from "react";
import { GridIcon, HomeIcon, LayersIcon, MailIcon, UserIcon } from "./Icons.jsx";

const TABS = [
  ["top", "Home", HomeIcon],
  ["projects", "Work", GridIcon],
  ["skills", "Stack", LayersIcon],
  ["about", "About", UserIcon],
  ["contact", "Contact", MailIcon],
];

// Phones and tablets: a tab bar fixed to the bottom of the screen (CSS hides it on desktop).
// The tab for the section in the middle of the screen lights up; Experience counts as About.
export default function MobileNav() {
  const [active, setActive] = useState("top");

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id === "experience" ? "about" : e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of ["top", "projects", "skills", "about", "experience", "contact"]) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, []);

  return (
    <nav className="mobile-nav" aria-label="Sections">
      {TABS.map(([id, label, Icon]) => (
        <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>
          <Icon size={22} />
          {label}
        </a>
      ))}
    </nav>
  );
}
