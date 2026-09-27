import { site } from "./site.js";

// Newest first. `to: null` means "Present". Months are 3-letter abbreviations.
export const experience = [
  {
    role: site.diploma.title,
    org: site.diploma.provider,
    from: { year: 2026 },
    to: null,
    description:
      "A two-year, NZQA-approved diploma covering application, web, mobile and games development.",
  },
  {
    role: "NZ Diploma in Web Development and Design (Level 5)",
    org: site.diploma.provider,
    from: { month: "Jan", year: 2025 },
    to: { month: "Dec", year: 2025 },
    description:
      "A one-year, NZQA-approved diploma covering C#, front-end development with HTML, CSS, Bootstrap and React, back-end development with SQL and ASP.NET MVC, UI/UX design in Figma, Selenium testing, and Agile and DevOps practices.",
  },
  {
    role: "Intern",
    org: "HYNDS Support Centre",
    from: { month: "Aug", year: 2024 },
    to: { month: "Sep", year: 2024 },
    description:
      "Supported inventory organisation and storage management, and shadowed staff across teams to learn how collaboration drives daily operations.",
  },
  {
    role: "Co-founder & Leader",
    org: "Filipino Cultural Group, Papakura High School",
    from: { year: 2023 },
    to: { year: 2024 },
    description:
      "Helped start the school's first Filipino student group and launch its first Filipino Language Week, with performances and traditional food.",
  },
];
