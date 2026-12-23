# Graph Report - portofolio_web  (2026-12-21)

## Corpus Check
- Corpus is ~24,098 words - fits in a single context window. You may not need a graph.

## Summary
- 229 nodes · 404 edges · 11 communities
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Hero Topography WebGL
- Snake Entry Gate
- Tooling & Dev Dependencies
- App Pages & Project Routes
- Next.js & React Core
- Footer & Artwork Placeholders
- TypeScript Configuration
- Root Layout & Atmosphere
- Three.js Fisheye Showcase
- SoftAurora WebGL2 Shader
- Package Scripts

## God Nodes (most connected - your core abstractions)
1. `Topography()` - 16 edges
2. `compilerOptions` - 16 edges
3. `getAllProjects()` - 12 edges
4. `react` - 11 edges
5. `next` - 10 edges
6. `stepSnake()` - 8 edges
7. `scripts` - 7 edges
8. `lucide-react` - 7 edges
9. `SnakeGate()` - 7 edges
10. `HeroStage()` - 7 edges

## Surprising Connections (you probably didn't know these)
- `RootLayout()` --calls--> `SnakeGate()`  [EXTRACTED]
  src/app/layout.tsx → src/components/gate/SnakeGate.tsx
- `RootLayout()` --calls--> `Footer()`  [EXTRACTED]
  src/app/layout.tsx → src/components/layout/Footer.tsx
- `generateStaticParams()` --calls--> `getAllProjects()`  [EXTRACTED]
  src/app/projects/[slug]/page.tsx → src/data/projects.ts
- `generateMetadata()` --calls--> `getProjectBySlug()`  [EXTRACTED]
  src/app/projects/[slug]/page.tsx → src/data/projects.ts
- `ProjectDetailContent()` --calls--> `SurrealPlaceholder()`  [EXTRACTED]
  src/app/projects/[slug]/page.tsx → src/components/ui/SurrealPlaceholder.tsx

## Import Cycles
- None detected.

## Communities (11 total, 0 thin omitted)

### Community 0 - "Hero Topography WebGL"
Cohesion: 0.09
Nodes (32): CameraFrame, clamp(), compile(), corner(), DIRECTIONS, fineDetail(), HitPoint, HOVER_EFFECTS (+24 more)

### Community 1 - "Snake Entry Gate"
Cohesion: 0.12
Nodes (31): COLUMN_LEFT_PERCENTS, GRID_TILES, GridTile, PLAYFIELD_CELLS, RevealStage, ROW_TOP_PERCENTS, SnakeGate(), advanceHead() (+23 more)

### Community 2 - "Tooling & Dev Dependencies"
Cohesion: 0.10
Nodes (25): eslintConfig, devDependencies, eslint@^10, eslint-config-next@16.5.1, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, @types/node@^24.19.5, @types/react@^19 (+17 more)

### Community 3 - "App Pages & Project Routes"
Cohesion: 0.16
Nodes (19): HomePage(), generateMetadata(), generateStaticParams(), ProjectCaseNumber(), ProjectDetailContent(), ProjectDetailPage(), ProjectDetailPageProps, ProjectDetailSkeleton() (+11 more)

### Community 4 - "Next.js & React Core"
Cohesion: 0.12
Nodes (18): nextConfig, dependencies, lucide-react@^1.91.0, next@16.5.1, react@19.3.1, react-dom@19.3.1, lucide-react, next (+10 more)

### Community 5 - "Footer & Artwork Placeholders"
Cohesion: 0.15
Nodes (16): Footer(), InstagramMark(), LinkedinMark(), renderSocialIcon(), SOCIAL_LINKS, ASPECT_CLASSES, renderModernArtwork(), SurrealPlaceholder() (+8 more)

### Community 6 - "TypeScript Configuration"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 7 - "Root Layout & Atmosphere"
Cohesion: 0.23
Nodes (8): inter, jetbrainsMono, metadata, RootLayout(), spaceGrotesk, AtmosphereBeam(), GrainOverlay(), Header()

### Community 8 - "Three.js Fisheye Showcase"
Cohesion: 0.27
Nodes (10): three@^0.188.0, three, createProjectCardTexture(), drawMotifPattern(), ProjectThreeShowcase(), scrollToProject(), ProjectThreeShowcaseProps, wrapIndex() (+2 more)

### Community 9 - "SoftAurora WebGL2 Shader"
Cohesion: 0.31
Nodes (9): clamp(), compile(), link(), NormalizedAuroraSettings, parseColor(), ProgramInfo, smoother(), SoftAurora() (+1 more)

### Community 10 - "Package Scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, start, test, typecheck

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `Next.js & React Core` to `Hero Topography WebGL`, `Snake Entry Gate`, `Tooling & Dev Dependencies`, `App Pages & Project Routes`, `Root Layout & Atmosphere`, `Three.js Fisheye Showcase`, `SoftAurora WebGL2 Shader`?**
  _High betweenness centrality (0.403) - this node is a cross-community bridge._
- **Should `Hero Topography WebGL` be split into smaller, more focused modules?**
  _Cohesion score 0.0907563025210084 - nodes in this community are weakly interconnected._
- **Why does `next` connect `Next.js & React Core` to `Tooling & Dev Dependencies`, `App Pages & Project Routes`, `Footer & Artwork Placeholders`, `Root Layout & Atmosphere`, `Three.js Fisheye Showcase`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **Should `Snake Entry Gate` be split into smaller, more focused modules?**
  _Cohesion score 0.11586452762923351 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `Tooling & Dev Dependencies` to `Snake Entry Gate`, `App Pages & Project Routes`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Should `Tooling & Dev Dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.0960591133004926 - nodes in this community are weakly interconnected._
- **Should `Next.js & React Core` be split into smaller, more focused modules?**
  _Cohesion score 0.1225296442687747 - nodes in this community are weakly interconnected._