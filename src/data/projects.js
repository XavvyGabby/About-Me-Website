import { site } from "./site.js";

// Add a project by adding an object here.
// - `featured: true` puts it in the big card (only the first featured one is used).
// - `summary` is the one-liner on grid cards; `description` (2–3 sentences) is used when featured.
// - Media lives in public/projects/<id>/ and is referenced as "projects/<id>/<file>":
//     image: screenshot / cover, 16:9 (e.g. "projects/project-slayer/cover.jpg")
//     video: optional short muted clip, MP4 (H.264), ideally under ~10 MB
//            (e.g. "projects/project-slayer/preview.mp4"). The image is used as its poster frame.
//     screens: phone apps — up to 3 portrait screenshots shown side by side instead of `image`
//              (e.g. ["projects/quickqueue/home.png", "projects/quickqueue/detail.png"]).
//     portrait: true — for a portrait `video`, fits it in the frame instead of cropping.
// - `group: true` shows a "Group Project" badge next to the title.
//   The featured clip autoplays while on screen; grid clips play on hover/focus.
// - `code` / `live`: links; a link is hidden while it's empty.
// - `placeholder: true` renders a "Coming soon" card.
export const projects = [
  {
    id: "project-slayer",
    featured: true,
    title: "Project Slayer",
    summary: "A 2D roguelike shooter built in Unity: survive the waves, with a new enemy type joining every round.",
    description:
      "A 2D roguelike shooter I programmed in Unity. You survive wave after wave by defeating enemies, and every new wave brings in a new type of enemy to deal with.",
    tech: ["Unity", "C#"],
    image: "projects/project-slayer/projectslayer_gameunity.png", // ponytail: editor screenshot, swap for a gameplay frame
    video: "projects/project-slayer/projectslayer_democlip.mp4",
    code: "", // TODO (Xander)
    live: "", // TODO (Xander): e.g. an itch.io page
  },
  {
    id: "campuspulse",
    title: "CampusPulse",
    group: true,
    summary:
      "A social app for university students, built with .NET MAUI: posts, comments and reactions, plus campus events and announcements.",
    description:
      "A social media app for university students, built with .NET MAUI. Students can post, comment and react, follow campus events and announcements, and pick their interests, backed by an ASP.NET Core API with login and an admin dashboard.",
    tech: [".NET MAUI", "C#", "ASP.NET Core", "Entity Framework", "MSTest"],
    screens: [
      "projects/campuspulse/campuspulse_homefeed.jpg",
      "projects/campuspulse/campuspulse_events.jpg",
      "projects/campuspulse/campuspulse_profile.jpg",
    ],
    video: "",
    portrait: true,
    code: "",
    live: "",
  },
  {
    id: "quickqueue",
    title: "QuickQueue",
    group: true,
    summary: "A .NET MAUI app that predicts café wait times on campus from how busy each queue is.",
    description:
      "A .NET MAUI app for checking campus café queues. Pick a café and it estimates your wait from how many people are in line and that café's average service time.",
    tech: [".NET MAUI", "C#", "XAML", "MSTest"],
    screens: [
      "projects/quickqueue/quickqueue_home.jpg",
      "projects/quickqueue/quickqueue_view.jpg",
      "projects/quickqueue/quickqueue_result.jpg",
    ],
    video: "",
    portrait: true,
    code: "",
    live: "",
  },
  {
    id: "heatedhaven",
    title: "HeatedHaven",
    summary:
      "A Django recipe-sharing site: create an account, post and edit your own recipes, search and bookmark other people's, and catch the Chef's Special video.",
    description:
      "A recipe-sharing website built with Django. Users register and log in to add, edit and delete their own recipes, search and bookmark recipes shared by others, and browse featured dishes in a carousel alongside a Chef's Special video.",
    tech: ["Django", "Python", "HTML", "CSS"],
    image: "projects/heatedhaven/heatedhaven_lunch.png",
    video: "",
    // TODO (Xander): the repo is private right now. Once it's public, set:
    // code: "https://github.com/XavvyGabby/Food-Recipe-App",
    code: "",
    live: "",
  },
  {
    id: "portfolio-v2",
    title: "Personal portfolio v2",
    summary:
      "This site: a single-page React portfolio with four themes, including a Roman mode, and a draggable 3D badge.",
    tech: ["React", "Vite", "Three.js", "Motion", "CSS"],
    image: "", // Added once the site is finished
    video: "",
    code: site.repo,
    live: site.liveUrl,
  },
];
