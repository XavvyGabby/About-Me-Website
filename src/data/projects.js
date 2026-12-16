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
    tagline: "Top-down 2D action game with a dragon boss",
    role: "Solo: programming, level design, UI and audio",
    type: "Game",
    when: "Apr – May 2026",
    description:
      "A complete top-down 2D game I made on my own in Unity 6 for a diploma assessment. A knight fights through waves of melee tanks and archers, then a three-phase dragon boss. The tiles, sprites and audio come from third-party asset packs; the code, level and game flow are mine.",
    built: [
      "The player: WASD movement on Unity's new Input System, a health bar and weapon switching",
      "Three weapons: a dash-thrust spear, an arc-swing sword and a charge-shot bow with an aim indicator",
      "Three enemy types, including the dragon boss, and a wave spawner that spawns just off camera",
      "The game flow: synopsis, menus, settings, pause, checkpoints, a running timer, and death and win screens",
      "The tilemap level, collisions and map bounds, with the sprites, animations, music and sound effects wired in",
      "The Windows build, plus an issue log of the 18 bugs I found and fixed",
    ],
    features: [
      "Three weapons: thrust and dash with the spear, sweep with the sword, charge and shoot with the bow",
      "Three waves of melee tanks, archers and a dragon boss",
      "A boss with three phases: melee, a flying strike, then fireballs and summons",
      "A checkpoint at each cleared wave, so you retry from there after dying",
      "A running timer on the HUD and on the death and win screens",
    ],
    challenge:
      "The weapons fought each other: scripts sat on the wrong objects and every weapon fired at once. I moved each script onto its own weapon, switched them all off in Awake() and had a WeaponManager turn on only the equipped one. A related bug, player movement overriding the spear's dash, I fixed with an isDashing flag.",
    tech: ["Unity", "C#", "Input System", "2D Tilemap", "TextMeshPro"],
    shots: [
      {
        src: "projects/project-slayer/projectslayer_gameunity.png",
        video: "projects/project-slayer/projectslayer_democlip.mp4",
        alt: "Gameplay clip",
      },
      { src: "projects/project-slayer/projectslayer_gameunity.png", alt: "Level in the Unity editor" },
      { src: "projects/project-slayer/projectslayer_menuunity.png", alt: "Main menu in the Unity editor" },
    ],
    code: "https://github.com/XavvyGabby/Project-Slayer",
    live: "", // Windows build only for now; add an itch.io page here if there's ever one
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
    tagline: "Predicts campus café wait times and queue status",
    role: "Frontend developer",
    type: "Mobile app",
    team: "4 students",
    when: "Aug 2026 · 3-day sprint",
    description:
      "A diploma team project for an Agile DevOps course: a .NET MAUI app (Android and Windows) that shows students how busy each campus café is before they walk over. A teammate wrote the wait-time and status calculation; I built the screens and the navigation.",
    built: [
      "The Home, Café Detail and QuickQueue pages in XAML: café cards, status badges and photo headers",
      "The navigation: a Home / QuickQueue tab bar and a Home → Café Detail → QuickQueue flow with Shell routes and query parameters",
      "My own Git branch, merging in a teammate's queue logic and fixing the Git problems along the way",
    ],
    features: [
      "Browse every campus café with its current wait and status",
      "Open a café for its wait time, status and a recommendation",
      "Enter how many people are waiting and calculate the wait",
      "Get a plain-language tip on whether to join the queue",
    ],
    challenge:
      "Commits kept failing because Visual Studio's .vs cache folder was being tracked and got locked mid-commit. I added .vs/ to .gitignore, untracked it with git rm -r --cached .vs, and redid the commit with Visual Studio fully closed.",
    tech: [".NET MAUI", "C#", "XAML", "Azure DevOps"],
    screens: [
      { src: "projects/quickqueue/quickqueue_home.jpg", alt: "Home" },
      { src: "projects/quickqueue/quickqueue_view.jpg", alt: "Café view" },
      { src: "projects/quickqueue/quickqueue_result.jpg", alt: "Result" },
    ],
    code: "", // Private team repo on Azure DevOps
    live: "",
  },
  {
    id: "heatedhaven",
    title: "HeatedHaven",
    tagline: "Community site to discover, share and bookmark recipes",
    role: "Solo",
    type: "Web app",
    description:
      "A Django recipe website for home cooks: one place to find meal ideas, read a recipe's ingredients and steps, share your own recipes and bookmark the ones you want to come back to.",
    built: [
      "The Django app structure and the recipe back end, on SQLite",
      "Registration and login, plus creating, editing and deleting recipes",
      "Bookmarks and saved recipes, category filtering and search",
      "The home-page carousel with recipe details and See more / See less controls",
      "The profile, login, registration, category and recipe pages",
      "A Chef's Special video and a community-feedback section on the landing page",
    ],
    features: [
      "Create, edit and delete your own recipes",
      "Browse recipes by category and subcategory",
      "Search recipes by name",
      "Bookmark recipes and find them again on your profile",
      "Featured recipes in a home-page carousel",
    ],
    challenge:
      "Bookmarks kept breaking because they went through an unreliable User.profile link, and some users ended up with two profiles. I switched bookmarking to the recipe's bookmarked_by many-to-many field, adding or removing the logged-in user directly, and traced the duplicate profiles to profile creation being triggered in more than one place.",
    tech: ["Django", "Python", "JavaScript", "Bootstrap", "SQLite", "HTML", "CSS"],
    shots: [
      { src: "projects/heatedhaven/heatedhaven_lunch.png", alt: "Lunch recipes" },
      { src: "projects/heatedhaven/heatedhaven_home.png", alt: "Home page" },
      { src: "projects/heatedhaven/heatedhaven_recipeview.png", alt: "Recipe page" },
      { src: "projects/heatedhaven/heatedhaven_search.png", alt: "Search" },
      { src: "projects/heatedhaven/heatedhaven_bookmarks.png", alt: "Bookmarks" },
    ],
    code: "https://github.com/XavvyGabby/Food-Recipe-App",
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
