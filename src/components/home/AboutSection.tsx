"use client";

import BlurText from "@/components/effects/BlurText";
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
      className="mx-auto max-w-7xl px-6 py-20 sm:px-10 sm:py-28 lg:px-14"
    >
      <h2
        id="about-heading"
        className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
      >
        <BlurText
          key={`${locale}-about-heading`}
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

      <div className="mt-8 max-w-4xl rounded-2xl border border-white/12 bg-[#0B0B0E] p-8 sm:p-12">
        <BlurText
          key={`${locale}-about-bio`}
          text={copy.bio}
          effect="blur"
          animateBy="words"
          direction="top"
          delay={16}
          stepDuration={0.32}
          blur={7}
          distance={16}
          className="text-base leading-relaxed text-zinc-200 sm:text-lg"
        />
      </div>
    </section>
  );
}
