import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { Suspense } from "react";
import { AtmosphereBeam } from "@/components/effects/AtmosphereBeam";
import { GrainOverlay } from "@/components/effects/GrainOverlay";
import { SnakeGate } from "@/components/gate/SnakeGate";
import { CornerOverlay } from "@/components/layout/CornerOverlay";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { LanguageProvider } from "@/context/LanguageContext";
import "lenis/dist/lenis.css";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: {
    default: "Raihan Ata Putra — Portfolio",
    template: "%s — Raihan Ata Putra",
  },
  description:
    "I enjoy building digital solutions, exploring new technologies, and turning ideas into functional applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="relative flex min-h-full flex-col bg-[var(--bg-void)] text-[var(--text-alabaster)]">
        <LanguageProvider>
          <SmoothScroll />
          <Suspense fallback={null}>
            <SnakeGate />
          </Suspense>
          <AtmosphereBeam />
          <GrainOverlay />
          <CornerOverlay />
          <Header />
          <main className="relative z-10 flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
