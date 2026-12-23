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
    heroImageSrc: "/images/foremag/hero.png",
    heroFigureLabel: "01 // FORE.MAG",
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
        figureLabel: "01.A // EDITORIAL COVER",
        caption: "Minimalist dark-mode automotive magazine layout with Swiss editorial grid.",
      },
      {
        id: "foremag-2",
        aspect: "wide",
        motif: "stepped-void",
        imageSrc: "/images/foremag/02-foremeg.png",
        figureLabel: "01.B // SPATIAL MOTION & INTERACTIONS",
        caption: "Cinematic blur reveals, text-scramble hover cues, and 3D spatial accents.",
      },
    ],
  },
  {
    slug: "niskala",
    indexLabel: "02",
    title: "Niskala",
    subtitle: "A cultural survival horror adventure inspired by the Ramayana.",
    category: "Game",
    year: "2026",
    role: "3D Modeling, Environment Development & Blueprint Implementation",
    meta: "Game Development · Unreal Engine 5",
    techTools: ["Unreal Engine 5", "Blueprints", "Blender"],
    summary:
      "Niskala is a 3D single-player survival horror adventure inspired by the Ramayana epic and Javanese cultural heritage. Players explore a supernatural realm through environmental challenges, cultural puzzles, and dangerous encounters.",
    heroMotif: "stepped-void",
    heroImageSrc: "/images/niskala/hero.jpeg",
    heroFigureLabel: "02 // NISKALA",
    chapters: [
      {
        id: "context",
        index: "01",
        heading: "Overview",
        body: "Niskala explores Indonesian cultural heritage through a survival horror game inspired by the Ramayana. Players take the role of Sinta Maheswari, navigating a supernatural realm filled with mysterious environments, ancient structures, and challenging encounters.",
      },
      {
        id: "concept",
        index: "02",
        heading: "Gameplay & Highlights",
        body: "The game combines exploration, environmental puzzles, and survival mechanics across four chapters. Gameplay challenges incorporate elements of Javanese culture, including Aksara Jawa and Wayang-inspired puzzles, connecting cultural concepts with interactive experiences.",
      },
      {
        id: "execution",
        index: "03",
        heading: "My Contributions",
        body: "Contributed to 3D modeling and environment development, creating environmental assets and structures. Implemented interactive puzzle mechanics using Unreal Engine Blueprints, developed death, sound, and cinematic triggers, configured lighting and audio, and worked on performance optimization.",
      },
    ],
    gallery: [
      {
        id: "niskala-1",
        aspect: "wide",
        motif: "stepped-void",
        imageSrc: "/images/niskala/01-niskala.jpeg",
        figureLabel: "02.A // ENVIRONMENT DESIGN",
        caption: "3D environments and atmospheric locations developed for Niskala.",
      },
      {
        id: "niskala-2",
        aspect: "wide",
        motif: "silent-corridor",
        imageSrc: "/images/niskala/02-niskala.jpeg",
        figureLabel: "02.B // PUZZLE SYSTEM",
        caption: "Interactive environmental puzzles implemented using Unreal Engine Blueprints.",
      },
    ],
  },
  {
    slug: "poly-and-olly",
    indexLabel: "03",
    title: "Poly & Olly: The Missing Pages",
    subtitle:
      "A two-player 3D cooperative math game turning elementary geometry into hands-on teamwork.",
    category: "Game",
    year: "2026–2027",
    role: "UI/UX Design, Gameplay Interaction, 3D Modeling & VFX",
    meta: "Final Year Project · In Development (Sep 2026 – Jan 2027) · Co-developed with Adli Hakimarzuq Sabekti",
    techTools: [
      "Unity 6 (URP)",
      "Game Design",
      "Co-op",
      "EdTech",
      "Low-Poly Papercraft",
    ],
    summary:
      "Our Final Year Project at Politeknik Negeri Semarang: a two-player 3D cooperative adventure built in Unity 6 (URP) that helps elementary students visualize, discuss, and apply 2D and 3D geometry concepts together.",
    heroMotif: "horizon-eclipse",
    heroImageSrc: "/images/poly-and-olly/hero.png",
    heroFigureLabel: "03 // POLY & OLLY",
    chapters: [
      {
        id: "overview-problem",
        index: "01",
        heading: "Overview & The Problem",
        lead: "Making Geometry Click Through Play and Teamwork",
        body: "Elementary students often struggle to move past memorizing formulas toward actually understanding shapes. Poly & Olly: The Missing Pages turns 2D and 3D geometry concepts into collaborative spatial reasoning.",
        paragraphs: [
          "Elementary students often struggle to move past memorizing formulas toward actually understanding shapes. National academic assessment (TKA) results for SD/MI in 2026 highlight the gap: Mathematics averaged 43.41, well behind Indonesian Language at 60.14. Classroom studies point to a similar bottleneck—students struggle with 2D shape properties, perimeter, area, and visualization, while 56.5% of surveyed fifth-graders reported difficulty grasping and solving 3D solid problems.",
          "Poly & Olly: The Missing Pages is our Final Year Project at Politeknik Negeri Semarang—a two-player cooperative adventure game designed to help elementary students visualize, discuss, and apply 2D and 3D geometry concepts together. Rather than drilling basic arithmetic (addition, subtraction, multiplication, or division), the game assumes students already know core operations and focuses on conceptual understanding, spatial reasoning, and problem-solving.",
        ],
        listHeading: "Why this approach is grounded in research:",
        bullets: [
          {
            label: "Digital reach & lower stress",
            text: "In a KPAI survey cited by Budiawan et al. (2024), roughly 55% of surveyed children and teens aged 10–18 (13,840 of 25,164) played online games. Separately, Alsswey & Malak (2024) reported a ~36.2% drop in stress symptom scores (from 19.01 to 12.13) when learning used gamification compared with a control group at 17.92.",
          },
          {
            label: "Game-based learning impact",
            text: "A meta-analysis of 18 studies covering 1,595 elementary students (Behnamnia et al., 2024) reported an overall STEM effect size of 0.834, and 0.571 across six math-focused studies.",
          },
          {
            label: "Cooperative learning power",
            text: "Talkhan et al. (2025) analyzed 30 studies and found a combined effect size of Hedges' g = 0.71 for cooperative math learning—rising to g = 0.79 among primary school students.",
          },
          {
            label: "Built to assist teachers",
            text: "Drawing on Russo et al. (2021) and Sun et al. (2023), the game is intentionally designed as a classroom companion that supports teacher scaffolding, not a replacement for the teacher.",
          },
        ],
      },
      {
        id: "design-art-process",
        index: "02",
        heading: "Design, Art Direction & Process",
        lead: "Built With Structure—Not Just Entertainment",
        body: "We built the game in Unity 6 (URP) using a Tearaway-inspired low-poly papercraft aesthetic following the 6-stage Game Development Life Cycle (GDLC).",
        paragraphs: [
          "We built the game in Unity 6 (URP) using a Tearaway-inspired low-poly papercraft aesthetic—giving abstract geometric solids a tactile, storybook look that invites 6th-grade students to explore rather than stare at flat textbook diagrams.",
          "To keep pedagogy aligned with game feel, development follows the 6-stage Game Development Life Cycle (GDLC) (Ramadan & Widyani, 2013):",
        ],
        bullets: [
          {
            label: "Initiation",
            text: "Identified geometry learning gaps, defined target learners, and established the two-player cooperative concept around 2D shapes (bangun datar) and 3D solids (bangun ruang).",
          },
          {
            label: "Pre-production",
            text: "Authored the Game Design Document (GDD), rules, level progression, UI/UX layouts, question mechanics, and playable prototypes to test two-player interaction early.",
          },
          {
            label: "Production",
            text: "Built core mechanics, collaborative two-player systems, geometry challenges, visual assets, and interactive environments inside Unity 6.",
          },
          {
            label: "Testing (Alpha)",
            text: "Verified menus, co-op sync, scoring, win/lose states, and mathematical accuracy—looping back into Pre-production and Production whenever friction appeared.",
          },
          {
            label: "Beta & Release",
            text: "User testing with elementary students and post-play questionnaires will validate usability, engagement, and conceptual support before producing the final build and user guide.",
          },
        ],
      },
      {
        id: "gameplay-evaluation",
        index: "03",
        heading: "How It Plays & Evaluation Scope",
        lead: "Two Players. Shared Clues. One Solution.",
        body: "Every level asks players to observe geometric properties, split tasks, compare clues, and agree on a strategy before acting—turning math reasoning into an active conversation instead of a solo worksheet.",
        paragraphs: [
          "Every level asks players to observe geometric properties, split tasks, compare clues, and agree on a strategy before acting—turning math reasoning into an active conversation instead of a solo worksheet.",
        ],
        listHeading: "Core gameplay loop:",
        bullets: [
          {
            label: "Launch & Brief",
            text: "Students enter the game through the main menu (Play, Guide, Learning Materials, Settings) and review clear challenge objectives and rules.",
          },
          {
            label: "Explore & Decode",
            text: "Players inspect interactive 2D/3D objects and clues to identify properties, dimensions, perimeter, area, surface area, or volume.",
          },
          {
            label: "Collaborate & Validate",
            text: "Both players discuss strategies and execute actions together. The system returns positive feedback on correct solutions or corrective guidance so teams can reflect and retry.",
          },
          {
            label: "Progress & Recap",
            text: "Completed challenges track progress toward escalating stages, ending with team achievements and a concise summary of the math concepts applied.",
          },
        ],
        note: "Current Status & Evaluation Focus: Currently in development ahead of scheduled school beta testing in January 2027. Evaluation focuses on functionality, ease of use, user experience, and how well the game supports conceptual understanding of 2D and 3D geometry—explicitly framed as a short-term learning-media evaluation rather than a claim of long-term academic gain.",
      },
    ],
    gallery: [
      {
        id: "poly-olly-1",
        aspect: "wide",
        motif: "horizon-eclipse",
        imageSrc: "/images/poly-and-olly/01-poly-and-olly.png",
        figureLabel: "03.A // LOW-POLY PAPERCRAFT WORLD",
        caption: "A tactile Tearaway-inspired 3D environment built in Unity 6 (URP).",
      },
      {
        id: "poly-olly-2",
        aspect: "wide",
        motif: "inverted-prism",
        imageSrc: "/images/poly-and-olly/02-poly-and-olly.png",
        figureLabel: "03.B // CO-OP GEOMETRY PUZZLES",
        caption: "Two-player 2D shape and 3D solid challenges grounded in spatial reasoning.",
      },
    ],
  },
  {
    slug: "crowdfunding-cerdas",
    indexLabel: "04",
    title: "Crowdfunding Cerdas: Ketika Teknologi Bertemu Kemanusiaan",
    subtitle:
      "A 3D animated short turning digital-donation literacy and giving data into an engaging story.",
    category: "Media",
    year: "2025",
    role: "3D Modeling, Rigging, Character Animation & Motion Graphics",
    meta: "OLIVIA X 2025 (Digital Creative) · Runtime 3:53",
    techTools: [
      "Blender",
      "3D Animation",
      "Rigging",
      "Motion Graphics",
      "Educational Media",
    ],
    summary:
      "A 3-minute 53-second 3D educational animation created in Blender for OLIVIA X 2025 (Digital Creative), blending character storytelling with animated World Giving Index 2023 infographics on safe digital donations.",
    heroMotif: "inverted-prism",
    heroImageSrc: "/images/crowdfunding-cerdas/hero.png",
    heroFigureLabel: "04 // CROWDFUNDING CERDAS",
    chapters: [
      {
        id: "concept-mission",
        index: "01",
        heading: "Concept & Mission",
        lead: "Teaching Safe Online Giving Through 3D Storytelling",
        body: 'Crowdfunding Cerdas: Ketika Teknologi Bertemu Kemanusiaan ("Smart Crowdfunding: Where Technology Meets Humanity") is a 3-minute 53-second 3D educational animation created for the Digital Creative category at OLIVIA X 2025.',
        paragraphs: [
          'Online crowdfunding has made charity effortless—but it also demands sharper digital literacy so donors know how to verify campaigns and donate safely. Crowdfunding Cerdas: Ketika Teknologi Bertemu Kemanusiaan ("Smart Crowdfunding: Where Technology Meets Humanity") is a 3-minute 53-second 3D educational animation created for the Digital Creative category at OLIVIA X 2025.',
          "Aimed at teenagers and young adults, the film breaks down responsible digital donation habits through relatable storytelling rather than dry rules or long slides.",
        ],
      },
      {
        id: "production-pipeline",
        index: "02",
        heading: "Production Pipeline & Visual Storytelling",
        lead: "Character Animation Meets Data Visualization in Blender",
        body: "The entire project was produced inside Blender, blending character-driven scenes with animated infographic segments.",
        paragraphs: [
          "The entire project was produced inside Blender, blending character-driven scenes with animated infographic segments:",
        ],
        bullets: [
          {
            label: "3D modeling & rigging",
            text: "Built original polygonal assets and rigged characters—Rey and Zara—to anchor the narrative and guide viewers through everyday online donation scenarios.",
          },
          {
            label: "Motion graphics & infographics",
            text: "Translated real-world giving data, including insights from the World Giving Index 2023, into animated 3D/2D visual sequences so statistical trends read cleanly on screen.",
          },
          {
            label: "Pacing for retention",
            text: "Structured the 3:53 runtime to move smoothly between character dialogue, risk awareness, and actionable safe-donation takeaways.",
          },
        ],
      },
      {
        id: "key-takeaways",
        index: "03",
        heading: "Key Takeaways & Craft Growth",
        lead: "Turning Complex Digital Ethics Into Watchable Media",
        body: "Creating Crowdfunding Cerdas strengthened both technical 3D execution and communication design.",
        paragraphs: [
          "Creating Crowdfunding Cerdas strengthened both technical 3D execution and communication design:",
        ],
        bullets: [
          {
            label: "Full solo-to-pipeline literacy",
            text: "Connected polygonal modeling, skeleton rigging, scene animation, and infographic timing into one cohesive short film.",
          },
          {
            label: "Data-backed storytelling",
            text: "Practiced condensing real charity-index statistics into clear, audience-friendly visuals without overwhelming the viewer.",
          },
          {
            label: "Purpose-first media",
            text: "Positioned 3D animation not just as a visual showcase, but as practical public education around safe technology use.",
          },
        ],
      },
    ],
    gallery: [
      {
        id: "crowdfunding-1",
        aspect: "wide",
        motif: "inverted-prism",
        imageSrc: "/images/crowdfunding-cerdas/01-crowdfunding.png",
        figureLabel: "04.A // CHARACTER RIGGING (REY & ZARA)",
        caption: "Original polygonal 3D characters rigged and animated inside Blender.",
      },
      {
        id: "crowdfunding-2",
        aspect: "wide",
        motif: "beam-descent",
        imageSrc: "/images/crowdfunding-cerdas/02-crowdfunding.png",
        figureLabel: "04.B // DATA & INFOGRAPHICS",
        caption: "Animated 3D/2D World Giving Index 2023 insights integrated into story scenes.",
      },
    ],
  },
  {
    slug: "arena-karya",
    indexLabel: "05",
    title: "Arena Karya",
    subtitle:
      "A web-based platform streamlining creative competition and event management across four distinct user roles.",
    category: "Web",
    year: "2026",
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
      "Midtrans (Sandbox)",
    ],
    summary:
      "Arena Karya streamlines creative competitions and events with dedicated dashboards and workflows for Administrators, Organizers, Judges, and Participants—covering setup, registration, email verification, entry payments, and scoring.",
    heroMotif: "stepped-void",
    heroImageSrc: "/images/arka/hero.jpeg",
    heroFigureLabel: "05 // ARENA KARYA",
    chapters: [
      {
        id: "overview",
        index: "01",
        heading: "Overview",
        body: "Arena Karya is a web-based platform designed to streamline the organization and management of creative competitions and events.",
        paragraphs: [
          "Arena Karya is a web-based platform designed to streamline the organization and management of creative competitions and events. It provides dedicated workflows and dashboards for four distinct user roles—Administrators, Organizers, Judges, and Participants—covering everything from event setup and registration to email verification, entry payments, and submission scoring.",
        ],
      },
      {
        id: "contributions",
        index: "02",
        heading: "My Contributions",
        body: "Focused on backend architecture, relational data design, authentication, and third-party service integrations.",
        bullets: [
          {
            label: "Backend & multi-role flows",
            text: "Worked on backend development using Supabase (PostgreSQL) and Next.js server-side routes/services to support multi-role data flows across Administrators, Organizers, Judges, and Participants.",
          },
          {
            label: "Database & competition logic",
            text: "Collaborated on database schema design, authentication, and core competition management logic (event timelines, participant registration, and qualification flows).",
          },
          {
            label: "Third-party integrations",
            text: "Helped integrate third-party services including Brevo for email verification and Midtrans (Sandbox) for competition entry payments.",
          },
          {
            label: "Team collaboration",
            text: "Collaborated with frontend and UI/UX teammates via Git and GitHub using feature branches.",
          },
        ],
      },
      {
        id: "stack-scope",
        index: "03",
        heading: "Project Details",
        body: "Built between March and June 2026 as a full-stack team web application using Next.js, React, TypeScript, Tailwind CSS, Supabase (PostgreSQL), Brevo, and Midtrans (Sandbox).",
        note: "Source code is available on GitHub at github.com/zerocode129/arena-karya.",
      },
    ],
    gallery: [
      {
        id: "arka-1",
        aspect: "wide",
        motif: "stepped-void",
        imageSrc: "/images/arka/01-arka.jpeg",
        figureLabel: "05.A // MULTI-ROLE WORKFLOW",
        caption: "Competition management dashboards and structured workflows across four roles.",
      },
      {
        id: "arka-2",
        aspect: "wide",
        motif: "beam-descent",
        imageSrc: "/images/arka/02-arka.jpeg",
        figureLabel: "05.B // EVENTS & SCORING",
        caption: "Event registration, email verification, entry payments, and submission scoring.",
      },
    ],
  },
  {
    slug: "dentalink",
    indexLabel: "06",
    title: "Dentalink",
    subtitle:
      "A mobile application simplifying dental clinic booking and teleconsultation services.",
    category: "App",
    year: "2025–2026",
    role: "Mobile Developer",
    meta: "Mobile Application · Oct 2025 – May 2026 · Completed",
    liveUrl: "https://github.com/Bhosya/dentalink",
    techTools: ["Flutter", "Dart", "SQL"],
    summary:
      "Dentalink simplifies dental clinic booking and teleconsultation services so patients can schedule appointments and consult with dental professionals backed by a structured relational SQL database.",
    heroMotif: "silent-corridor",
    heroImageSrc: "/images/dentalink/hero.jpeg",
    heroFigureLabel: "06 // DENTALINK",
    chapters: [
      {
        id: "overview",
        index: "01",
        heading: "Overview",
        body: "Dentalink is a mobile application built to simplify dental clinic booking and teleconsultation services.",
        paragraphs: [
          "Dentalink is a mobile application built to simplify dental clinic booking and teleconsultation services. The platform helps patients schedule appointments and consult with dental professionals more conveniently, supported by structured patient and clinic data stored in a relational SQL database.",
        ],
      },
      {
        id: "contributions",
        index: "02",
        heading: "My Contributions",
        body: "Collaborated on mobile UI flows, SQL data management, and team version control.",
        bullets: [
          {
            label: "Flutter screens & user flows",
            text: "Collaborated on building mobile app screens and booking/teleconsultation user flows in Flutter.",
          },
          {
            label: "Relational SQL database",
            text: "Worked with a relational SQL database to manage clinic schedules, patient data, and appointment records.",
          },
          {
            label: "Team collaboration",
            text: "Collaborated with teammates via Git and GitHub.",
          },
        ],
      },
      {
        id: "stack-scope",
        index: "03",
        heading: "Project Details",
        body: "Developed between October 2025 and May 2026 as a cross-platform mobile application built with Flutter, Dart, and a relational SQL database.",
        note: "Source code is available on GitHub at github.com/Bhosya/dentalink.",
      },
    ],
    gallery: [
      {
        id: "dentalink-1",
        aspect: "portrait",
        motif: "silent-corridor",
        imageSrc: "/images/dentalink/01-dentalink.jpeg",
        figureLabel: "06.A // BOOKING FLOW",
        caption: "Mobile screens and user flows for dental clinic appointment booking.",
      },
      {
        id: "dentalink-2",
        aspect: "portrait",
        motif: "horizon-eclipse",
        imageSrc: "/images/dentalink/02-dentalink.jpeg",
        figureLabel: "06.B // TELECONSULTATION",
        caption: "Patient consultation interface backed by structured clinic and appointment records.",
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
