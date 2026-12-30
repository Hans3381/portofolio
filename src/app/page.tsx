import { HeroScrollParallax } from "@/components/hero/HeroScrollParallax";
import { AboutSection } from "@/components/home/AboutSection";
import { ProjectDashboard } from "@/components/projects/ProjectDashboard";

export default function HomePage() {
  return (
    <div className="relative">
      <HeroScrollParallax />

      {/* Page 2 & 3 rising smoothly over the shrinking Page 1 hero (landonorris.com style) */}
      <div className="relative z-20 -mt-[18vh] overflow-clip rounded-t-[32px] border-t border-white/12 bg-[#030304]">
        {/* Section 2: Selected Works (Three.js fog-eye leaning right + baked SoftAurora VP9 WebM) */}
        <ProjectDashboard />

        {/* Section 3: About Me */}
        <AboutSection />
      </div>
    </div>
  );
}
