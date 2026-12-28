import {
  BookOpen,
  Boxes,
  Clapperboard,
  Code2,
  Database,
  Gamepad2,
  Globe,
  GraduationCap,
  HardDrive,
  Layers,
  Move3d,
  Newspaper,
  Server,
  Sparkles,
  Users,
  Video,
  Workflow,
  type LucideIcon,
} from "lucide-react";

interface TechIconProps {
  readonly name: string;
  readonly className?: string;
}

const LUCIDE_FALLBACK_MAP: Readonly<Record<string, LucideIcon>> = {
  "web development": Globe,
  "editorial design": Newspaper,
  "self-hosted": Server,
  "game design": Gamepad2,
  "co-op": Users,
  edtech: GraduationCap,
  "low-poly papercraft": Boxes,
  "3d animation": Clapperboard,
  rigging: Move3d,
  "motion graphics": Sparkles,
  "educational media": BookOpen,
  blueprints: Workflow,
  sql: Database,
  cinemachine: Video,
  "unity input system": Gamepad2,
  "git lfs": HardDrive,
};

function renderBrandLogoSvg(normalized: string, className: string) {
  if (normalized.includes("next.js") || normalized === "nextjs") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.75" />
        <path
          d="M8.5 16V8l8.8 11.2"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15.5 8v5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (normalized === "react") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        <circle cx="12" cy="12" r="2" fill="currentColor" />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4.2"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4.2"
          transform="rotate(60 12 12)"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4.2"
          transform="rotate(120 12 12)"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    );
  }

  if (normalized.includes("typescript")) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        <rect
          x="2.5"
          y="2.5"
          width="19"
          height="19"
          rx="2.5"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <path
          d="M6.8 11h4.6M9.1 11v6.2M17.2 12.1c-.45-.6-1.1-.95-1.95-.95-1.15 0-1.95.6-1.95 1.48 0 .85.62 1.25 1.8 1.57l.75.2c1.12.3 1.7.72 1.7 1.56 0 .96-.86 1.54-2.16 1.54-1.08 0-1.88-.42-2.34-1.12"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (normalized.includes("tailwind")) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className={className}
      >
        <path d="M12 6.5c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.65 14.5 6.5 12 6.5zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35-.98-1-2.09-2.15-4.59-2.15z" />
      </svg>
    );
  }

  if (normalized.includes("three.js") || normalized === "threejs") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        <path
          d="M4.5 4.5L19.5 9l-11 11-4-15.5z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M8.5 12.2l4.8 1.5 1.4-4.7-6.2 3.2z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M4.5 4.5l10.2 4.5M8.5 12.2L8.5 20"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (normalized.includes("supabase") || normalized.includes("postgres")) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className={className}
      >
        <path d="M13.3 21.3c-.45.57-1.37.26-1.38-.47l-.16-9.59h8.03c1.45 0 2.26 1.67 1.35 2.8l-7.84 7.26zM10.7 2.7c.45-.57 1.37-.26 1.38.47l.16 9.59H4.21c-1.45 0-2.26-1.67-1.35-2.8L10.7 2.7z" />
      </svg>
    );
  }

  if (normalized.includes("brevo")) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.75" />
        <path
          d="M9 7.5h3.5a2.3 2.3 0 0 1 0 4.6H9V7.5zm0 4.6h4a2.45 2.45 0 0 1 0 4.9H9v-4.9z"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (normalized.includes("midtrans")) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        <path
          d="M7 5v14M12 3v18M17 7v10"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (normalized.includes("flutter")) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className={className}
      >
        <path d="M14.3 2.5L4.8 12l2.9 2.9 12.4-12.4h-5.8zm0 8.9l-5 5 5.1 5.1h5.8l-5.1-5.1 5-5h-5.8z" />
      </svg>
    );
  }

  if (normalized === "dart") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        <path
          d="M5.5 6.5L13 3l7.5 7.5-3.2 7.8-4.5 2.7L5.5 14V6.5z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M5.5 6.5L16.8 18M13 3l3.8 15"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (normalized.includes("unreal")) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.75" />
        <path
          d="M8 8.5c0 0 1-.5 1 1v4.8c0 .8.6 1.2 1.4 1.2.9 0 2.1-.9 2.6-1.5V9.5c0-1 .9-1.1.9-1.1V15c0 .7.4 1 1.1.6L16.3 14.5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (normalized.includes("blender")) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        <circle cx="13.5" cy="13.5" r="5.5" stroke="currentColor" strokeWidth="1.75" />
        <circle cx="13.5" cy="13.5" r="2.1" fill="currentColor" />
        <path
          d="M4.2 15.8l4.8-3.8M5 10.5l5.4.5M8.8 5.2l4.4 3.4"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (normalized.includes("unity")) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        <path
          d="M12 2.5L20 7.2v9.6L12 21.5 4 16.8V7.2L12 2.5z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M12 12l8-4.8M12 12L4 7.2M12 12v9.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (normalized === "c#" || normalized === "csharp") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        <path
          d="M12 2.5L20 7.2v9.6L12 21.5 4 16.8V7.2L12 2.5z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M13 9.2a3.3 3.3 0 1 0 0 5.6M15.4 9.5l-.4 5M17.4 9.5l-.4 5M14.3 11h4M14.1 13h4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (normalized === "git") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        <rect
          x="12"
          y="2.5"
          width="13.4"
          height="13.4"
          rx="2.2"
          transform="rotate(45 12 2.5)"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <circle cx="9.8" cy="10.2" r="1.4" fill="currentColor" />
        <circle cx="14.6" cy="12" r="1.4" fill="currentColor" />
        <circle cx="9.8" cy="15.4" r="1.4" fill="currentColor" />
        <path
          d="M9.8 11.6v2.4M10.9 10.6l2.5 1"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return null;
}

export function TechIcon({ name, className = "h-4 w-4" }: TechIconProps) {
  const normalized = name.trim().toLowerCase();

  const brand = renderBrandLogoSvg(normalized, className);
  if (brand) {
    return brand;
  }

  const LucideIconComponent =
    LUCIDE_FALLBACK_MAP[normalized] ??
    (normalized.includes("design")
      ? Layers
      : normalized.includes("sql")
        ? Database
        : Code2);

  return <LucideIconComponent aria-hidden="true" className={className} strokeWidth={1.75} />;
}