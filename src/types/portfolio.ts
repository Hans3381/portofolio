export type ProjectCategory = "Web" | "Game" | "App" | "Systems" | "Media";

export type SurrealMotif =
  | "beam-descent"
  | "stepped-void"
  | "horizon-eclipse"
  | "monolith-rift"
  | "inverted-prism"
  | "silent-corridor";

export type AspectVariant = "wide" | "square" | "portrait";

export type SocialPlatform = "github" | "linkedin" | "mail";

export interface ProjectChapterBullet {
  readonly label: string;
  readonly text: string;
}

export interface ProjectChapter {
  readonly id: string;
  readonly index: string;
  readonly heading: string;
  readonly body: string;
  readonly lead?: string;
  readonly paragraphs?: readonly string[];
  readonly listHeading?: string;
  readonly bullets?: readonly ProjectChapterBullet[];
  readonly note?: string;
}

export interface ProjectGalleryFrame {
  readonly id: string;
  readonly aspect: AspectVariant;
  readonly motif: SurrealMotif;
  readonly imageSrc?: string;
  readonly figureLabel: string;
  readonly caption: string;
}

export interface Project {
  readonly slug: string;
  readonly indexLabel: string;
  readonly title: string;
  readonly subtitle: string;
  readonly category: ProjectCategory;
  readonly year: string;
  readonly role: string;
  readonly meta?: string;
  readonly liveUrl?: string;
  readonly techTools: readonly [string, ...string[]];
  readonly summary: string;
  readonly heroMotif: SurrealMotif;
  readonly heroImageSrc?: string;
  readonly heroAspect?: AspectVariant;
  readonly heroFigureLabel: string;
  readonly chapters: readonly [ProjectChapter, ...ProjectChapter[]];
  readonly gallery: readonly [ProjectGalleryFrame, ...ProjectGalleryFrame[]];
}

export interface SocialLink {
  readonly platform: SocialPlatform;
  readonly label: string;
  readonly handle: string;
  readonly href: string;
}
