"use client";

import { ScrollLyricReveal } from "@/components/projects/ScrollLyricReveal";
import { useLanguage } from "@/context/LanguageContext";

const ABOUT_COPY = {
  en: {
    heading: "About Me",
    bio: "I'm Raihan Ata Putra, an Informatics Engineering student at Politeknik Negeri Semarang with a strong interest in software development and technology. I enjoy exploring different areas of development, including web applications, software systems, IoT, and game development. Through academic projects, competitions, and personal exploration, I'm accustomed to working with various programming languages, frameworks, and development tools. Among those fields, game development is my main focus—designing interactive experiences, gameplay mechanics, and 3D environments, while experimenting with new technologies to turn ideas into meaningful digital products.",
  },
  id: {
    heading: "Tentang Saya",
    bio: "Saya Raihan Ata Putra, mahasiswa Teknik Informatika di Politeknik Negeri Semarang yang memiliki ketertarikan pada pengembangan perangkat lunak dan teknologi. Saya senang mengeksplorasi berbagai bidang pengembangan, termasuk aplikasi web, sistem perangkat lunak, IoT, dan pengembangan gim. Melalui proyek akademik, kompetisi, dan eksplorasi pribadi, saya terbiasa bekerja dengan berbagai bahasa pemrograman, framework, dan perangkat pengembangan. Di antara bidang tersebut, pengembangan gim menjadi fokus yang paling saya tekuni—merancang pengalaman interaktif, mekanik gameplay, lingkungan 3D, serta bereksperimen dengan teknologi baru untuk mengubah ide menjadi produk digital yang bermakna.",
  },
} as const;

export function AboutSection() {
  const { locale } = useLanguage();
  const copy = ABOUT_COPY[locale];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-7xl px-6 py-24 sm:px-10 sm:py-32 lg:px-14"
    >
      <div className="grid grid-cols-1 gap-8 border-t border-white/12 pt-12 lg:grid-cols-12 lg:gap-12 lg:pt-16">
        <div className="lg:sticky lg:top-28 lg:col-span-3 lg:self-start">
          <h2
            id="about-heading"
            className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            {copy.heading}
          </h2>
        </div>

        <div className="lg:col-span-9">
          <ScrollLyricReveal
            key={`${locale}-about-bio`}
            text={copy.bio}
            variant="embedded"
            textClassName="font-display text-2xl font-medium leading-[1.32] tracking-[-0.02em] text-white sm:text-3xl md:text-[2.15rem] lg:text-[2.45rem]"
          />
        </div>
      </div>
    </section>
  );
}
