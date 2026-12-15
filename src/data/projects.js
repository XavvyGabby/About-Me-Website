import { site } from "./site.js";

// Add a project by adding an object here. Each one is a row in the project index that opens into
// a case file.
// - `tagline`: the one-liner on the row. `description`: the paragraph in the case file.
// - `role` / `type`: shown at the top of the case file. `features`: the "Key features" list.
// - Optional: `team` (e.g. "3 students"), `when` (e.g. "Oct – Dec 2026"), `built` (a "What I built"
//   list, best for team projects) and `challenge` (a "Hardest problem" paragraph). Hidden when empty.
// - Projects with `shots` (wide screenshots or a clip) open in the desktop window, with Preview and
//   Case file tabs; projects with `screens` (phone apps) open as a two-page book.
// - `featured: true` adds the red FEATURED label and opens that case file on page load.
// - `group: true` adds the GROUP label.
// - Media lives in public/projects/<id>/ and is referenced as "projects/<id>/<file>":
//     shots:   landscape screenshots, 16:9. The first is the main image; with more than one,
//              thumbnails switch between them. Add `video` to a shot to make it a muted looping clip
//              (MP4/H.264, ideally under ~10 MB) with `src` as its poster frame.
//     screens: phone apps, up to 3 portrait screenshots shown side by side instead of `shots`.
//   With neither, the case file shows a "screenshots coming" placeholder.
// - `code` / `live`: links; a link is hidden while it's empty.
export const projects = [
  {
    id: "songbird",
    featured: true,
    title: "Songbird Clinic",
    group: true,
    tagline: "Online booking and live portals for a clinic",
    role: "Implementation and Git lead",
    type: "Web app",
    team: "3 students",
    when: "Oct – Dec 2026 · in progress",
    description:
      "A diploma team project: one site for a made-up community clinic, where guests ask for a call-back, patients book visits, and doctors, reception and admins run their day.",
    built: [
      "Project set-up (Django, Docker and the team docs); led planning and Git reviews",
      "The guest site, sign-up and login, and the Patient Portal",
      "The whole doctor portal: schedule, appointment requests and availability",
      "Staff chat, notifications and live page updates",
    ],
    features: [
      "Book, reschedule and cancel visits from a doctor's real free times",
      "Doctors accept, decline or suggest another time from a live calendar",
      "Real-time staff chat and pages that update without reloading",
      "Online visits through Google Meet links",
    ],
    challenge:
      "Stopping double-booking. Checks in Python could both pass when two requests arrived at the same moment, so I moved the rule into PostgreSQL: the database itself refuses an overlapping booking, and the site shows a friendly \"that time was just taken\".",
    tech: ["Django", "Python", "PostgreSQL", "Django Channels", "JavaScript", "Docker", "Azure"],
    // Guest-site screens only. songbird_guest04 (teammates' names and avatars) is left out on purpose.
    shots: [
      {
        src: "projects/songbird/songbird_guest01.png",
        video: "projects/songbird/songbird_clip.mp4",
        alt: "Site walkthrough",
      },
      { src: "projects/songbird/songbird_guest01.png", alt: "How a visit works, in four steps" },
      { src: "projects/songbird/songbird_register.png", alt: "Creating an account" },
      { src: "projects/songbird/songbird_guest02.png", alt: "Location and opening hours" },
      { src: "projects/songbird/songbird_guest03.png", alt: "Our story: why a lantern" },
      { src: "projects/songbird/songbird_terms.png", alt: "Privacy and terms" },
      { src: "projects/songbird/songbird_terms02.png", alt: "Terms of service" },
    ],
    code: "", // Private team repo on Azure DevOps
    // Student demo: remove this link once it's taken down after the final assessment.
    live: "https://songbird-demo-0ri0s-dxcadgf9heb2fghs.japanwest-01.azurewebsites.net/",
  },
  {
    id: "project-slayer",
    featured: true,
    title: "Project Slayer",
    tagline: "2D roguelike shooter",
    role: "Solo",
    type: "Game",
    description:
      "A 2D roguelike shooter I programmed in Unity. You survive wave after wave by defeating enemies, and every new wave brings in a new type of enemy to deal with.",
    features: [
      "Wave-based survival with a new enemy type each wave",
      "Melee and ranged weapons: sword, spear and bow",
      "Dragon boss fight with its own health bar",
      "Death and win screens showing the wave reached and time survived",
    ],
    tech: ["Unity", "C#"],
    shots: [
      {
        src: "projects/project-slayer/projectslayer_gameunity.png",
        video: "projects/project-slayer/projectslayer_democlip.mp4",
        alt: "Gameplay clip",
      },
      { src: "projects/project-slayer/projectslayer_gameunity.png", alt: "Level in the Unity editor" },
      { src: "projects/project-slayer/projectslayer_menuunity.png", alt: "Main menu in the Unity editor" },
    ],
    code: "", // TODO (Xander)
    live: "", // TODO (Xander): e.g. an itch.io page
  },
  {
    id: "campuspulse",
    featured: true,
    title: "CampusPulse",
    group: true,
    tagline: "Campus community app for posts, events and announcements",
    role: "Full-stack developer and UI designer",
    type: "Mobile app",
    team: "3 students",
    when: "Aug – Sep 2026",
    description:
      "A diploma team project: one place for a campus's student posts, events and official announcements, with moderation tools for admins. Built with .NET MAUI for Android and Windows, on an ASP.NET Core REST API with JWT login and an Azure SQL database.",
    built: [
      "Registration, login and role-based access for Students and Admins, including account deactivation and suspension",
      "The Admin dashboard, category management, user profiles and a feed personalised by followed interests",
      "A redesign of the Student and Admin screens and the app's navigation, tested and fixed on a real Android phone",
      "Comment editing, search and filtering, and input validation; merged teammates' branches",
    ],
    features: [
      "Post, comment and react",
      "Join events and track the ones you're attending",
      "Read campus-wide announcements",
      "Follow interests to personalise the feed",
      "Moderate reports and manage users",
    ],
    challenge:
      "The app's flat page routing had no back history, so \"Back\" sent people to the wrong screen. I added a small navigation history helper that records each route and returns to the real previous page.",
    tech: [".NET MAUI", "C#", "ASP.NET Core", "Entity Framework", "Azure SQL", "JWT", "MSTest"],
    screens: [
      { src: "projects/campuspulse/campuspulse_homefeed.jpg", alt: "Home feed" },
      { src: "projects/campuspulse/campuspulse_events.jpg", alt: "Events" },
      { src: "projects/campuspulse/campuspulse_profile.jpg", alt: "Profile" },
    ],
    code: "",
    live: "",
  },
  {
    id: "quickqueue",
    title: "QuickQueue",
    group: true,
    tagline: "Predicts campus café wait times",
    role: "Designer and implementation",
    type: "Mobile app",
    description:
      "A .NET MAUI app for checking campus café queues. Pick a café and it estimates your wait from how many people are in line and that café's average service time.",
    features: [
      "Choose from the campus cafés",
      "Wait estimate: people in line × service time",
      "Queue status based on how many are waiting",
      "Queue logic covered by MSTest unit tests",
    ],
    tech: [".NET MAUI", "C#", "XAML", "MSTest"],
    screens: [
      { src: "projects/quickqueue/quickqueue_home.jpg", alt: "Home" },
      { src: "projects/quickqueue/quickqueue_view.jpg", alt: "Café view" },
      { src: "projects/quickqueue/quickqueue_result.jpg", alt: "Result" },
    ],
    code: "",
    live: "",
  },
  {
    id: "heatedhaven",
    title: "HeatedHaven",
    tagline: "Recipe-sharing website",
    role: "Solo",
    type: "Web app",
    description:
      "A recipe-sharing website built with Django. Users register and log in to add, edit and delete their own recipes, search and bookmark recipes shared by others, and browse featured dishes in a carousel alongside a Chef's Special video.",
    features: [
      "Login and registration",
      "Add, edit and delete your own recipes",
      "Search and bookmark recipes",
      "Featured carousel and a Chef's Special video",
    ],
    tech: ["Django", "Python", "HTML", "CSS"],
    shots: [
      { src: "projects/heatedhaven/heatedhaven_lunch.png", alt: "Lunch recipes" },
      { src: "projects/heatedhaven/heatedhaven_home.png", alt: "Home page" },
      { src: "projects/heatedhaven/heatedhaven_recipeview.png", alt: "Recipe page" },
      { src: "projects/heatedhaven/heatedhaven_search.png", alt: "Search" },
      { src: "projects/heatedhaven/heatedhaven_bookmarks.png", alt: "Bookmarks" },
    ],
    // TODO (Xander): the repo is private right now. Once it's public, set:
    // code: "https://github.com/XavvyGabby/Food-Recipe-App",
    code: "",
    live: "",
  },
  {
    id: "portfolio-v2",
    title: "Portfolio v2",
    tagline: "This site",
    role: "Solo",
    type: "Website",
    description: "This site: a single-page React portfolio with light and dark modes and a draggable 3D ID badge.",
    features: [
      "Swiss cyber-brutalist design with light and dark modes",
      "Draggable 3D lanyard badge you can flip",
      "Scroll-driven Motion animations",
      "Auto-deploys to GitHub Pages",
    ],
    tech: ["React", "Vite", "Three.js", "Motion", "CSS"],
    shots: [], // Added once the site is finished
    code: site.repo,
    live: site.liveUrl,
  },
];
