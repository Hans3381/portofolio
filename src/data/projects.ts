import type { Project, ProjectCategory } from "@/types/portfolio";

export const PROJECT_CATEGORIES = [
  "Web",
  "Game",
  "App",
  "Systems",
  "Media",
] as const satisfies readonly ProjectCategory[];

export const PROJECTS = [
  {
    slug: "foremag",
    indexLabel: "01",
    title: "Fore.Mag",
    subtitle:
      "A dark-mode digital automotive magazine exploring editorial typography, spatial motion, and spec-sheet storytelling.",
    category: "Web",
    year: "2026",
    role: "Full Stack Web Development & Self-Hosted Infrastructure",
    meta: "Personal Project · 2026 · Live at foremag.itsraihan.my.id",
    liveUrl: "https://foremag.itsraihan.my.id/",
    techTools: [
      "Web Development",
      "Editorial Design",
      "Three.js",
      "Next.js",
      "Self-Hosted",
    ],
    summary:
      "Fore.Mag flips the spreadsheet feel of typical automotive databases into a high-contrast dark-mode digital magazine pairing Swiss editorial layout with spatial motion and self-hosted Debian infrastructure.",
    heroMotif: "beam-descent",
    heroImageSrc: "/images/foremag/hero.webp",
    heroFigureLabel: "FORE.MAG",
    chapters: [
      {
        id: "concept-vision",
        index: "01",
        heading: "Concept & Editorial Vision",
        lead: "Car Specs, Reimagined as an Interactive Magazine",
        body: "Most automotive spec databases feel like spreadsheets. Fore.Mag flips that format into a high-contrast digital magazine designed to make vehicle photography, engine performance, and top-speed figures feel like pages from a modern collector's edition.",
        paragraphs: [
          "Most automotive spec databases feel like spreadsheets. Fore.Mag flips that format into a high-contrast digital magazine designed to make vehicle photography, engine performance, and top-speed figures feel like pages from a modern collector's edition.",
          "Built for automotive enthusiasts who appreciate clean layout craft, the project pairs minimalist dark-mode styling and Swiss editorial structure with a restrained Stone color palette and a checkerboard-inspired geometric wordmark—letting the machines and numbers hold full focus.",
        ],
      },
      {
        id: "visual-craft-stack",
        index: "02",
        heading: "Visual Craft & Technical Stack",
        lead: "Tactile Micro-Interactions Meets Self-Hosted Infrastructure",
        body: "Beyond static reading, Fore.Mag explores how lightweight motion and 3D cues can make browsing an editorial web app feel deliberate and responsive.",
        paragraphs: [
          "Beyond static reading, Fore.Mag explores how lightweight motion and 3D cues can make browsing an editorial web app feel deliberate and responsive:",
        ],
        bullets: [
          {
            label: "Signature interactions",
            text: 'Features a cinematic Gaussian blur on initial load, kinetic "text scramble" hover transitions, and 3D spatial navigation accents to elevate page flow without visual clutter.',
          },
          {
            label: "Frontend foundation",
            text: "Designed as a lean, performance-conscious web magazine prototype combining modern web tooling (including Next.js and Three.js experiments across its iteration history) with editorial-grade typography.",
          },
          {
            label: "Self-hosted deployment",
            text: "Containerized and deployed on a custom headless Debian Trixie home server under foremag.itsraihan.my.id, routed via Docker, Nginx, OpenMediaVault, and Cloudflare Tunnel (with Cloudflare DNS/edge protection) for reliable public access from bare-metal hardware.",
          },
        ],
      },
      {
        id: "outcome-learned",
        index: "03",
        heading: "Outcome & What I Learned",
        lead: "From Aesthetic Experiment to Live Production Domain",
        body: "Fore.Mag doubled as a sandbox for both UI/UX art direction and end-to-end self-hosting.",
        paragraphs: [
          "Fore.Mag doubled as a sandbox for both UI/UX art direction and end-to-end self-hosting:",
        ],
        bullets: [
          {
            label: "Design discipline",
            text: "Balanced expressive visual flourishes—like blur reveals and hover scrambles—with readable spacing for technical specs and photography.",
          },
          {
            label: "Infrastructure ownership",
            text: "Moved a personal creative project from localhost to a live, HTTPS-secured subdomain managed on self-hosted Linux infrastructure behind Cloudflare Tunnel.",
          },
        ],
        note: "Explore live: Visit foremag.itsraihan.my.id to browse the current edition.",
      },
    ],
    gallery: [
      {
        id: "foremag-1",
        aspect: "wide",
        motif: "beam-descent",
        imageSrc: "/images/foremag/01-foremag.png",
        figureLabel: "EDITORIAL COVER",
        caption:
          "Minimalist dark-mode automotive magazine layout with Swiss editorial grid.",
      },
      {
        id: "foremag-2",
        aspect: "wide",
        motif: "stepped-void",
        imageSrc: "/images/foremag/02-foremeg.webp",
        figureLabel: "SPATIAL MOTION & INTERACTIONS",
        caption:
          "Cinematic blur reveals, text-scramble hover cues, and 3D spatial accents.",
      },
    ],
  },
  {
    slug: "niskala",
    indexLabel: "02",
    title: "Niskala: The Chosen Bloodline",
    subtitle:
      "Niskala: The Chosen Bloodline is a 3D survival-horror action-adventure in Unreal Engine 5 that modernizes Javanese heritage and the Ramayana epic, transforming Aksara Jawa and Wayang lore into atmospheric environmental puzzles across four chapters.",
    category: "Game",
    year: "Mar – Jul 2026",
    role: "3D, Environment & Blueprints",
    meta: "Game Development · KMIPN VIII 2026 · Tim Triad",
    techTools: ["Unreal Engine 5", "Blueprints", "Blender", "Git"],
    summary:
      "Niskala: The Chosen Bloodline is a 3D survival-horror action-adventure in Unreal Engine 5 that modernizes Javanese heritage and the Ramayana epic, transforming Aksara Jawa and Wayang lore into atmospheric environmental puzzles across four chapters.",
    heroMotif: "stepped-void",
    heroImageSrc: "/images/niskala/hero.webp",
    heroFigureLabel: "NISKALA",
    chapters: [
      {
        id: "overview",
        index: "01",
        heading: "Overview",
        body: "Niskala: The Chosen Bloodline is a 3D survival-horror action-adventure in Unreal Engine 5 that modernizes Javanese heritage and the Ramayana epic, transforming Aksara Jawa and Wayang lore into atmospheric environmental puzzles across four chapters.",
      },
      {
        id: "contributions",
        index: "02",
        heading: "My Contributions",
        body: "Contributed to Blueprints puzzle systems, triggers, 3D environment modeling, lighting, audio, and performance optimization.",
        bullets: [
          {
            label: "Blueprint Puzzle Systems",
            text: "Built interactive Aksara Jawa and Wayang-inspired environmental puzzles using Unreal Engine 5 Blueprints.",
          },
          {
            label: "Event & Cinematic Triggers",
            text: "Implemented death, audio, and cinematic triggers to pace tension and guide player progression smoothly.",
          },
          {
            label: "3D & Environment Assets",
            text: "Modeled 3D assets and assembled atmospheric environments reflecting dark fantasy Javanese cultural themes.",
          },
          {
            label: "Lighting, Audio & Optimization",
            text: "Configured moody lighting, spatial audio integration, and baseline performance optimization across playable chapters.",
          },
        ],
      },
      {
        id: "details",
        index: "03",
        heading: "Project Details",
        body: "Completed between March and July 2026 by Tim Triad as a single-player competition game project created for the national student competition KMIPN VIII 2026.",
        note: "Playable build and gameplay showcase are accessible via the project download link.",
      },
    ],
    gallery: [
      {
        id: "niskala-1",
        aspect: "wide",
        motif: "stepped-void",
        imageSrc: "/images/niskala/01-niskala.webp",
        figureLabel: "PUZZLE SYSTEM",
        caption:
          "Interactive Aksara Jawa environmental puzzle powered by Unreal Engine 5 Blueprints.",
      },
      {
        id: "niskala-2",
        aspect: "wide",
        motif: "silent-corridor",
        imageSrc: "/images/niskala/02-niskala.jpeg",
        figureLabel: "LIGHTING & EXPLORATION",
        caption:
          "Lighting mood and level exploration following Sinta Maheswari across the dream realm.",
      },
    ],
  },
  {
    slug: "poly-and-olly",
    indexLabel: "03",
    title: "Poly & Olly: The Missing Pages",
    subtitle:
      "Poly & Olly: The Missing Pages is a 3D local co-op puzzle-platformer built in Unity 6 to help elementary students learn geometry across five chapters, turning 2D and 3D math concepts into playful, collaborative puzzles.",
    category: "Game",
    year: "Oct 2026 – Present",
    role: "Gameplay, VFX/Audio & Optimization",
    meta: "Capstone Game Project · In Active Development",
    techTools: [
      "Unity 6 (URP)",
      "C#",
      "Cinemachine",
      "Unity Input System",
      "Blender",
      "Git",
      "Git LFS",
    ],
    summary:
      "Poly & Olly: The Missing Pages is a 3D local co-op puzzle-platformer built in Unity 6 to help elementary students learn geometry across five chapters, turning 2D and 3D math concepts into playful, collaborative puzzles.",
    heroMotif: "horizon-eclipse",
    heroImageSrc: "/images/poly-and-olly/hero.webp",
    heroFigureLabel: "POLY & OLLY",
    chapters: [
      {
        id: "overview",
        index: "01",
        heading: "Overview",
        body: "Poly & Olly: The Missing Pages is a 3D local co-op puzzle-platformer built in Unity 6 to help elementary students learn geometry across five chapters, turning 2D and 3D math concepts into playful, collaborative puzzles.",
      },
      {
        id: "contributions",
        index: "02",
        heading: "My Contributions",
        body: "Focused on UI/UX and co-op gameplay, papercraft 3D puzzle assets, audio/VFX systems, and runtime optimization.",
        bullets: [
          {
            label: "UI/UX & Gameplay",
            text: "Designed and implemented menus, interactive puzzle flows, and visual feedback for two-player local co-op sessions.",
          },
          {
            label: "3D Puzzle Assets",
            text: "Created stylized papercraft 3D puzzle assets in Blender aligned with the game's playful geometry theme.",
          },
          {
            label: "Audio & VFX Systems",
            text: "Integrated pooled VFX and audio using ScriptableObject libraries, AudioMixer channels, 3D spatial sound, and pitch variations.",
          },
          {
            label: "Performance Optimization",
            text: "Improved runtime stability through shadow culling, ParticleDistanceCuller, NonAlloc physics checks, Awake() caching, and Animator.StringToHash.",
          },
        ],
      },
      {
        id: "details",
        index: "03",
        heading: "Project Details",
        body: "Developed from October 2026 to the present as a collaborative capstone game project in Unity 6 (URP), currently in active development using Git, GitHub, and Git LFS.",
        note: "Playable demo and repository access are available upon request during active development.",
      },
    ],
    gallery: [
      {
        id: "poly-olly-1",
        aspect: "wide",
        motif: "horizon-eclipse",
        imageSrc: "/images/poly-and-olly/01-poly-and-olly.webp",
        figureLabel: "CO-OP GAMEPLAY & VFX",
        caption:
          "Dynamic split-screen co-op camera, interactive puzzle UI, and papercraft VFX in action.",
      },
      {
        id: "poly-olly-2",
        aspect: "wide",
        motif: "inverted-prism",
        imageSrc: "/images/poly-and-olly/02-poly-and-olly.webp",
        figureLabel: "UNITY 6 WORKFLOW",
        caption:
          "Scene layout and asset workflow inside Unity 6 (URP) optimized for smooth co-op play.",
      },
    ],
  },
  {
    slug: "crowdfunding-cerdas",
    indexLabel: "04",
    title: "Crowdfunding Cerdas: Ketika Teknologi Bertemu Kemanusiaan",
    subtitle:
      "Crowdfunding Cerdas is a 3D educational animation produced in Blender to introduce crowdfunding concepts alongside digital and social literacy, demonstrating clean 3D asset production, environment staging, and cinematic lighting.",
    category: "Media",
    year: "2026",
    role: "3D Artist",
    meta: "3D Educational Animation · Blender",
    techTools: ["Blender"],
    summary:
      "Crowdfunding Cerdas is a 3D educational animation produced in Blender to introduce crowdfunding concepts alongside digital and social literacy, demonstrating clean 3D asset production, environment staging, and cinematic lighting.",
    heroMotif: "inverted-prism",
    heroImageSrc: "/images/crowdfunding-cerdas/hero.webp",
    heroFigureLabel: "CROWDFUNDING CERDAS",
    chapters: [
      {
        id: "overview",
        index: "01",
        heading: "Overview",
        body: "Crowdfunding Cerdas is a 3D educational animation produced in Blender to introduce crowdfunding concepts alongside digital and social literacy, demonstrating clean 3D asset production, environment staging, and cinematic lighting.",
      },
      {
        id: "contributions",
        index: "02",
        heading: "My Contributions",
        body: "Handled 3D city modeling, supporting props, character and scene animation, and shot lighting inside Blender.",
        bullets: [
          {
            label: "City & Environment Modeling",
            text: "Built 3D city settings and background environments in Blender to support clear visual storytelling.",
          },
          {
            label: "3D Props Creation",
            text: "Modeled supporting props and environmental details with clean geometry for consistent scene composition.",
          },
          {
            label: "Character & Scene Animation",
            text: "Animated characters and background scene elements to deliver engaging, easy-to-follow educational pacing.",
          },
          {
            label: "Scene Lighting Setup",
            text: "Configured lighting and framing across shots to maintain visual mood, depth, and subject readability.",
          },
        ],
      },
      {
        id: "details",
        index: "03",
        heading: "Project Details",
        body: "Completed in 2026 as a collaborative 3D educational media project focused on practical Blender asset creation, scene assembly, and animation workflows.",
        note: "The full 3D animation video can be viewed via the external watch link.",
      },
    ],
    gallery: [
      {
        id: "crowdfunding-1",
        aspect: "wide",
        motif: "inverted-prism",
        imageSrc: "/images/crowdfunding-cerdas/01-crowdfunding.webp",
        figureLabel: "BLENDER WORKSPACE",
        caption:
          "3D environment, props, and character animation workspace inside Blender.",
      },
      {
        id: "crowdfunding-2",
        aspect: "wide",
        motif: "beam-descent",
        imageSrc: "/images/crowdfunding-cerdas/02-crowdfunding.webp",
        figureLabel: "LIGHTING & COMPOSITION",
        caption:
          "Final lit shot highlighting scene composition and storytelling clarity.",
      },
    ],
  },
  {
    slug: "arena-karya",
    indexLabel: "05",
    title: "Arena Karya",
    subtitle:
      "Arena Karya is a web-based competition and event management platform built with Next.js and Supabase, providing dedicated workflows for administrators, organizers, judges, and participants from registration to scoring.",
    category: "Web",
    year: "Mar – Jun 2026",
    role: "Backend Developer",
    meta: "Web Application · Mar – Jun 2026 · Completed",
    liveUrl: "https://github.com/zerocode129/arena-karya",
    techTools: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase (PostgreSQL)",
      "Brevo",
      "Midtrans",
    ],
    summary:
      "Arena Karya is a web-based competition and event management platform built with Next.js and Supabase, providing dedicated workflows for administrators, organizers, judges, and participants from registration to scoring.",
    heroMotif: "stepped-void",
    heroImageSrc: "/images/arka/hero.jpeg",
    heroFigureLabel: "ARENA KARYA",
    chapters: [
      {
        id: "overview",
        index: "01",
        heading: "Overview",
        body: "Arena Karya is a web-based competition and event management platform built with Next.js and Supabase, providing dedicated workflows for administrators, organizers, judges, and participants from registration to scoring.",
      },
      {
        id: "contributions",
        index: "02",
        heading: "My Contributions",
        body: "Focused on backend architecture, relational data design, authentication, and third-party service integrations.",
        bullets: [
          {
            label: "Backend & Database Architecture",
            text: "Developed server-side logic and PostgreSQL schemas on Supabase to support four distinct user roles.",
          },
          {
            label: "Competition Workflow Logic",
            text: "Built backend flows for event creation, competition timelines, participant registration, and qualification management.",
          },
          {
            label: "Email & Payment Integration",
            text: "Integrated Brevo for account email verification and Midtrans Sandbox for competition entry payments.",
          },
          {
            label: "Team Git Collaboration",
            text: "Collaborated with frontend and UI/UX teammates via GitHub branches to keep backend routes aligned.",
          },
        ],
      },
      {
        id: "details",
        index: "03",
        heading: "Project Details",
        body: "Completed from March to June 2026 as a multi-developer project-based learning web platform with dedicated Frontend, Backend, and UI/UX teams.",
        note: "Source code is publicly available on GitHub at github.com/zerocode129/arena-karya.",
      },
    ],
    gallery: [
      {
        id: "arka-1",
        aspect: "wide",
        motif: "stepped-void",
        imageSrc: "/images/arka/01-arka.jpeg",
        figureLabel: "ROLE DASHBOARDS",
        caption:
          "Organizer and participant dashboards backed by Supabase role-based data flows.",
      },
      {
        id: "arka-2",
        aspect: "wide",
        motif: "beam-descent",
        imageSrc: "/images/arka/02-arka.jpeg",
        figureLabel: "REGISTRATION & PAYMENTS",
        caption:
          "End-to-end registration, timeline tracking, and Midtrans payment workflow.",
      },
    ],
  },
  {
    slug: "dentalink",
    indexLabel: "06",
    title: "Dentalink",
    subtitle:
      "Dentalink is a Flutter-based mobile application designed to simplify dental clinic appointment booking and teleconsultation, helping patients connect with dental professionals backed by structured relational SQL data.",
    category: "App",
    year: "Oct 2025 – May 2026",
    role: "Mobile App Developer",
    meta: "Mobile Application · Oct 2025 – May 2026 · Completed",
    liveUrl: "https://github.com/Bhosya/dentalink",
    techTools: ["Flutter", "Dart", "SQL", "Git"],
    summary:
      "Dentalink is a Flutter-based mobile application designed to simplify dental clinic appointment booking and teleconsultation, helping patients connect with dental professionals backed by structured relational SQL data.",
    heroMotif: "silent-corridor",
    heroImageSrc: "/images/dentalink/hero.jpeg",
    heroAspect: "portrait",
    heroFigureLabel: "DENTALINK",
    chapters: [
      {
        id: "overview",
        index: "01",
        heading: "Overview",
        body: "Dentalink is a Flutter-based mobile application designed to simplify dental clinic appointment booking and teleconsultation, helping patients connect with dental professionals backed by structured relational SQL data.",
      },
      {
        id: "contributions",
        index: "02",
        heading: "My Contributions",
        body: "Collaborated on Flutter mobile UI flows, appointment scheduling, SQL database management, and team version control.",
        bullets: [
          {
            label: "Mobile UI Implementation",
            text: "Collaborated on building responsive Flutter screens for clinic discovery, booking, and teleconsultation flows.",
          },
          {
            label: "Appointment Booking Flow",
            text: "Implemented patient scheduling flows to streamline clinic time-slot selection and appointment tracking.",
          },
          {
            label: "Relational SQL Data",
            text: "Worked with a structured SQL database to store clinic schedules, patient profiles, and booking records.",
          },
          {
            label: "Collaborative App Development",
            text: "Coordinated feature updates and debugging with teammates through Git and GitHub workflows.",
          },
        ],
      },
      {
        id: "details",
        index: "03",
        heading: "Project Details",
        body: "Completed between October 2025 and May 2026 as a collaborative academic mobile application project built with Flutter and SQL.",
        note: "Project repository is hosted on GitHub at github.com/Bhosya/dentalink.",
      },
    ],
    gallery: [
      {
        id: "dentalink-1",
        aspect: "portrait",
        motif: "silent-corridor",
        imageSrc: "/images/dentalink/01-dentalink.jpeg",
        figureLabel: "BOOKING & TELECONSULTATION",
        caption:
          "Patient appointment scheduling and teleconsultation interface built in Flutter.",
      },
      {
        id: "dentalink-2",
        aspect: "portrait",
        motif: "horizon-eclipse",
        imageSrc: "/images/dentalink/02-dentalink.jpeg",
        figureLabel: "HISTORY & SQL RECORDS",
        caption:
          "Structured booking history and patient records backed by a relational SQL database.",
      },
    ],
  },
] as const satisfies readonly Project[];

export type CategoryFilter = "All" | ProjectCategory;

export interface AdjacentProjects {
  readonly previous: Project;
  readonly next: Project;
}

export function getAllProjects(): readonly Project[] {
  return PROJECTS;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function filterProjectsByCategory(
  category: CategoryFilter,
): readonly Project[] {
  if (category === "All") {
    return PROJECTS;
  }
  return PROJECTS.filter((project) => project.category === category);
}

export function getAdjacentProjects(slug: string): AdjacentProjects | undefined {
  const currentIndex = PROJECTS.findIndex((project) => project.slug === slug);
  if (currentIndex === -1) {
    return undefined;
  }

  const total = PROJECTS.length;
  const previousIndex = (currentIndex - 1 + total) % total;
  const nextIndex = (currentIndex + 1) % total;
  const previous = PROJECTS[previousIndex];
  const next = PROJECTS[nextIndex];

  if (!previous || !next) {
    return undefined;
  }

  return { previous, next };
}

export function getCategoryCounts(): Readonly<Record<CategoryFilter, number>> {
  const counts: Record<CategoryFilter, number> = {
    All: PROJECTS.length,
    Web: 0,
    Game: 0,
    App: 0,
    Systems: 0,
    Media: 0,
  };

  for (const project of getAllProjects()) {
    const category: ProjectCategory = project.category;
    switch (category) {
      case "Web":
        counts.Web += 1;
        break;
      case "Game":
        counts.Game += 1;
        break;
      case "App":
        counts.App += 1;
        break;
      case "Systems":
        counts.Systems += 1;
        break;
      case "Media":
        counts.Media += 1;
        break;
      default: {
        const exhaustive: never = category;
        throw new Error(`Unhandled project category: ${String(exhaustive)}`);
      }
    }
  }

  return counts;
}