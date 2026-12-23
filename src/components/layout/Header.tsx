"use client";

import { Languages } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

const NAV_COPY = {
  en: {
    home: "Home",
    projects: "Projects",
    about: "About",
    contact: "Contact",
  },
  id: {
    home: "Beranda",
    projects: "Proyek",
    about: "Tentang",
    contact: "Kontak",
  },
} as const;

export function Header() {
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollY = useRef(0);
  const { locale, setLocale } = useLanguage();
  const labels = NAV_COPY[locale];

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      const prevY = lastScrollY.current;

      if (currentY <= 40) {
        setIsHidden(false);
      } else if (currentY > 60 && currentY > prevY + 4) {
        setIsHidden(true);
      } else if (currentY < prevY - 6) {
        setIsHidden(false);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      {/* Left Floating Island for RAP logo */}
      <Link
        href="/"
        data-testid="floating-logo-island"
        data-hidden={isHidden ? "true" : "false"}
        aria-label="Raihan Ata Putra — Home"
        className={`fixed top-4 left-3 z-40 flex h-[38px] items-center justify-center rounded-full border border-[#4ECDC4]/75 bg-[#0F524E]/90 px-2.5 text-white shadow-[0_14px_40px_rgba(78,205,196,0.34)] backdrop-blur-xl transition-all duration-300 ease-out hover:border-[#4ECDC4] sm:left-6 sm:h-[46px] sm:px-4 lg:left-10 ${
          isHidden
            ? "pointer-events-none -translate-y-24 opacity-0"
            : "pointer-events-auto translate-y-0 opacity-100"
        }`}
      >
        <Image
          src="/images/rap-logo.png"
          alt="RAP Logo"
          width={512}
          height={441}
          priority
          className="h-6 w-auto object-contain sm:h-8"
        />
      </Link>

      {/* Center Floating Navbar Island */}
      <header
        data-testid="floating-navbar"
        data-hidden={isHidden ? "true" : "false"}
        className={`pointer-events-none fixed inset-x-0 top-4 z-40 flex justify-center px-[76px] transition-all duration-300 ease-out sm:px-4 ${
          isHidden ? "-translate-y-24 opacity-0" : "translate-y-0 opacity-100"
        }`}
      >
        <div
          className={`flex h-[38px] items-center rounded-full border border-[#4ECDC4]/75 bg-[#0F524E]/90 px-3 text-white shadow-[0_14px_40px_rgba(78,205,196,0.34)] backdrop-blur-xl sm:h-[46px] sm:px-7 ${
            isHidden ? "pointer-events-none" : "pointer-events-auto"
          }`}
        >
          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-2.5 sm:gap-7"
          >
            <Link
              href="/"
              className="text-[10px] font-medium tracking-wide text-[#CCFBF1]/90 transition-colors duration-200 hover:text-white sm:text-xs"
            >
              {labels.home}
            </Link>
            <Link
              href="/#works"
              className="text-[10px] font-medium tracking-wide text-[#CCFBF1]/90 transition-colors duration-200 hover:text-white sm:text-xs"
            >
              {labels.projects}
            </Link>
            <Link
              href="/#about"
              className="text-[10px] font-medium tracking-wide text-[#CCFBF1]/90 transition-colors duration-200 hover:text-white sm:text-xs"
            >
              {labels.about}
            </Link>
            <Link
              href="/#contact"
              className="text-[10px] font-medium tracking-wide text-[#CCFBF1]/90 transition-colors duration-200 hover:text-white sm:text-xs"
            >
              {labels.contact}
            </Link>
          </nav>
        </div>
      </header>

      {/* Separate right-hand Floating Island for EN / ID translation */}
      <div
        data-testid="floating-translate-island"
        data-hidden={isHidden ? "true" : "false"}
        role="group"
        aria-label="Language switcher"
        className={`fixed top-4 right-3 z-40 flex h-[38px] items-center gap-1 rounded-full border border-[#4ECDC4]/75 bg-[#0F524E]/90 p-1 text-white shadow-[0_14px_40px_rgba(78,205,196,0.34)] backdrop-blur-xl transition-all duration-300 ease-out sm:right-6 sm:h-[46px] sm:p-1.5 lg:right-10 ${
          isHidden
            ? "pointer-events-none -translate-y-24 opacity-0"
            : "pointer-events-auto translate-y-0 opacity-100"
        }`}
      >
        <Languages
          aria-hidden="true"
          className="ml-2 hidden h-3.5 w-3.5 text-[#4ECDC4] sm:block"
          strokeWidth={2}
        />
        <button
          type="button"
          aria-label="Switch language to English"
          aria-pressed={locale === "en"}
          onClick={() => setLocale("en")}
          className={`cursor-pointer rounded-full px-2 py-1 font-mono text-[10px] font-semibold tracking-wider uppercase transition-colors duration-200 sm:px-2.5 sm:py-1.5 sm:text-[11px] ${
            locale === "en"
              ? "bg-[#4ECDC4] text-[#030304]"
              : "text-[#CCFBF1]/85 hover:text-white"
          }`}
        >
          EN
        </button>
        <button
          type="button"
          aria-label="Ganti bahasa ke Bahasa Indonesia"
          aria-pressed={locale === "id"}
          onClick={() => setLocale("id")}
          className={`cursor-pointer rounded-full px-2 py-1 font-mono text-[10px] font-semibold tracking-wider uppercase transition-colors duration-200 sm:px-2.5 sm:py-1.5 sm:text-[11px] ${
            locale === "id"
              ? "bg-[#4ECDC4] text-[#030304]"
              : "text-[#CCFBF1]/85 hover:text-white"
          }`}
        >
          ID
        </button>
      </div>
    </>
  );
}
