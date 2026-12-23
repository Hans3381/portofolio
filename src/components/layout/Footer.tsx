"use client";

import { ArrowUpRight, Mail } from "lucide-react";
import BlurText from "@/components/effects/BlurText";
import { useLanguage } from "@/context/LanguageContext";
import type { SocialLink, SocialPlatform } from "@/types/portfolio";

const FOOTER_COPY = {
  en: {
    heading: "Contact",
    tagline: "Always connected through these channels",
    backToTop: "Back to Top ↑",
    rights: "© 2026 RAIHAN ATA PUTRA — ALL RIGHTS RESERVED",
  },
  id: {
    heading: "Kontak",
    tagline: "Selalu terhubung melalui kanal berikut",
    backToTop: "Kembali ke Atas ↑",
    rights: "© 2026 RAIHAN ATA PUTRA — HAK CIPTA DILINDUNGI",
  },
} as const;

const SOCIAL_LINKS = [
  {
    platform: "github",
    label: "GitHub",
    handle: "github.com/Hans3381",
    href: "https://github.com/Hans3381",
  },
  {
    platform: "linkedin",
    label: "LinkedIn",
    handle: "www.linkedin.com/in/raihan-ata-putra-503a60446",
    href: "https://www.linkedin.com/in/raihan-ata-putra-503a60446",
  },
  {
    platform: "mail",
    label: "Mail",
    handle: "raihanataputra@gmail.com",
    href: "mailto:raihanataputra@gmail.com",
  },
] as const satisfies readonly SocialLink[];

function GithubMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 shrink-0 text-zinc-300 transition-colors duration-200 group-hover:text-[#4ECDC4]"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 shrink-0 text-zinc-300 transition-colors duration-200 group-hover:text-[#4ECDC4]"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function renderSocialIcon(platform: SocialPlatform) {
  switch (platform) {
    case "github":
      return <GithubMark />;
    case "linkedin":
      return <LinkedinMark />;
    case "mail":
      return (
        <Mail
          aria-hidden="true"
          className="h-4 w-4 shrink-0 text-zinc-300 transition-colors duration-200 group-hover:text-[#4ECDC4]"
          strokeWidth={1.75}
        />
      );
    default: {
      const exhaustive: never = platform;
      throw new Error(`Unhandled social platform: ${String(exhaustive)}`);
    }
  }
}

export function Footer() {
  const { locale } = useLanguage();
  const copy = FOOTER_COPY[locale];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      className="relative z-10 mt-20 overflow-hidden border-t border-white/12 bg-[#0C0C0F]"
    >
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-12 sm:px-10 sm:pt-14 lg:px-14">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              <BlurText
                key={`${locale}-footer-heading`}
                text={copy.heading}
                effect="blur"
                animateBy="words"
                direction="top"
                delay={70}
                stepDuration={0.35}
                blur={8}
                distance={18}
              />
            </h2>
            <BlurText
              key={`${locale}-footer-tagline`}
              text={copy.tagline}
              effect="blur"
              animateBy="words"
              direction="top"
              delay={35}
              stepDuration={0.32}
              blur={7}
              distance={16}
              className="text-sm text-zinc-300"
            />
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="cursor-pointer rounded-lg border border-white/15 bg-[#111115] px-3.5 py-2 font-mono text-xs font-medium text-zinc-200 uppercase transition-colors duration-200 hover:border-[#4ECDC4] hover:text-[#4ECDC4]"
          >
            {copy.backToTop}
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: RAIHAN wordmark */}
          <div className="flex flex-col justify-end lg:col-span-6">
            <p
              aria-hidden="true"
              className="m-0 font-display text-[clamp(4.25rem,11vw,9.5rem)] leading-[0.82] font-bold tracking-[-0.05em] text-white uppercase select-none"
            >
              RAIHAN
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-[11px] tracking-wider text-zinc-400 uppercase">
              <span>SEMARANG // INDONESIA</span>
              <span>{copy.rights}</span>
            </div>
          </div>

          {/* Right: Links */}
          <div className="flex flex-col gap-3 lg:col-span-6">
            {SOCIAL_LINKS.map((social) => {
              const isExternal = social.platform !== "mail";
              return (
                <a
                  key={social.platform}
                  href={social.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  aria-label={`${social.label} (${social.handle})`}
                  className="group flex items-center justify-between gap-4 rounded-xl border border-white/12 bg-[#111115] px-5 py-3.5 transition-colors duration-200 hover:border-[#4ECDC4]/60 hover:bg-[#16161B]"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    {renderSocialIcon(social.platform)}
                    <span className="shrink-0 font-display text-sm font-semibold tracking-wide text-white">
                      {social.label}
                    </span>
                  </span>

                  <span className="flex min-w-0 items-center gap-2.5">
                    <span className="truncate font-mono text-[11px] text-zinc-300 transition-colors duration-200 group-hover:text-white sm:text-xs">
                      {social.handle}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#4ECDC4]"
                      strokeWidth={1.75}
                    />
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
